import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from 'vite';

// Run the same TypeScript and JSX imports as the app, without a browser or mock keys.
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const bank = read('src/data/solutions.json');
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom'
});
const report = [];
const seen = new Set();
try {
  const { dataService } = await server.ssrLoadModule('/src/services/dataService.ts');
  const catalog = read('public/data/papers_catalog.json');
  const select = criteria => dataService.filterAndSort(catalog, {
    semester: 'ALL', subject: 'ALL', year: 'ALL', branch: 'ALL', ...criteria
  });
  const physics = select({ branch: 'COMMON', subject: 'phy' });
  assert.deepEqual(physics, select({ semester: '1', subject: 'phy' }));
  assert(physics.length >= 9 && physics.some(p => p.exam_code === '105201'));
  assert(select({ branch: 'CSE', subject: 'phy' }).some(p => p.exam_code === '105201'));
  assert.equal(select({ examCode: '101408', year: '2025' }).length, 2);
  assert(select({ examCode: 'PCC-EEE-01' }).some(p => p.exam_code === '100306'));
  const { splitMathText } = await server.ssrLoadModule('/src/utils/splitMathText.ts');
  const format = text => splitMathText(text, true).join('');
  assert.equal(format('Calculate (i) voltage (ii) current'), 'Calculate\n(i) voltage\n(ii) current');
  assert.equal(format('(a) First<br/> (b) Second'), '(a) First\n(b) Second');
  assert.equal(format('What is flux? Explain it.'), 'What is flux?\nExplain it.');
  assert.equal(format('Define A. Give examples.'), 'Define A.\nGive examples.');
  assert.equal(format('Evaluate \\( f(a) + f(b) \\).'), 'Evaluate \\( f(a) + f(b) \\).');
  assert.equal(splitMathText('A. Explain B.').join(''), 'A. Explain B.');
  const { modelAnswerService } = await server.ssrLoadModule('/src/services/modelAnswerService.ts');
  const { answerKeyService } = await server.ssrLoadModule('/src/services/answerKeyService.ts');
  const resolve = (...args) => answerKeyService.resolveAnswerKey(...args);
  for (const paper of read('public/data/papers_catalog.json')) {
    const { questions } = read('public/data/papers/' + paper.id + '.json');
    for (const q of questions) {
      for (const { id, text, options, subNumber } of q.subQuestions) {
        assert(!seen.has(id), id);
        assert(!/<br\b/i.test(format(text)), 'Unrendered break in ' + id);
        seen.add(id);
        const answer = modelAnswerService.findModelAnswer(text, q.marks, options, subNumber, id);
        const key = resolve(id, options, text, subNumber);
        const entry = bank[id];
        const mcq = !!options?.length;
        assert.equal(answer.points.length > 0, !!entry, id);
        if (entry) {
          assert(answer.points.every(p => p.body.trim()), id);
          assert.equal(answer.correctOptionLetter, entry.index == null ? undefined : String.fromCharCode(97 + entry.index), id);
          if (entry.citation) assert.equal(new URL(entry.citation.url).protocol, 'https:');
          assert.equal(resolve(id, options, text + ' changed'), null);
        }
        if (mcq && entry?.citation && entry.index != null) {
          assert.equal(key?.correctOptionIndex, entry.index, id);
          assert.equal(answer.correctOptionText, '(' + answer.correctOptionLetter + ') ' + options[key.correctOptionIndex]);
          assert.equal(resolve(id, [...options, 'extra option'], text), null);
          assert.equal(resolve('unknown', options, text), null);
        } else assert.equal(key, null, id);
        const status = !text.trim() ? 'Missing stem' : !entry ? 'Missing solution' :
          !entry.citation ? 'Unverified study note' : key ? 'Referenced MCQ' :
          mcq ? 'Referenced but ungraded' : 'Referenced written answer';
        report.push({id, paper: paper.id, subject: paper.subject_name, year: paper.year,
          question: q.title, text, options, status, gradedChoice: key ? answer.correctOptionLetter : null,
          solution: answer.points.map(p => p.body).join('\n'), reference: answer.citation?.url ?? null});
      }
    }
  }
  for (const id of Object.keys(bank)) assert(seen.has(id), 'Unknown ID: ' + id);
  for (const [id, choice] of Object.entries({
    sem1_phy_2025_1_q1_s1: 'c', sem1_bee_2025_8_q1_s10: 'a', sem2_dbms_2022_64_q1_s1: null
  })) assert.equal(report.find(row => row.id === id)?.gradedChoice, choice, id);
  console.table(Object.fromEntries([...new Set(report.map(r => r.status))].map(
    status => [status, report.filter(row => row.status === status).length]
  )));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(report, null, 2));
} finally {
  await server.close();
}
