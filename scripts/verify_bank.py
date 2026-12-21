import os
import subprocess
import json

cwd = os.getcwd()
bundle_code = f"""
import {{ ALL_QUESTIONS, MASTER_PROBABLE_PAPER, PYQ_ARCHIVE }} from '{cwd}/src/data/questionBank';
import {{ WEIGHTAGE_MATRIX }} from '{cwd}/src/data/examIntelligence';
console.log(JSON.stringify({{ ALL_QUESTIONS, MASTER_PROBABLE_PAPER, PYQ_ARCHIVE, WEIGHTAGE_MATRIX }}));
"""
with open('/tmp/extract_tgt_socsc.ts', 'w') as f:
    f.write(bundle_code)
subprocess.run(['./node_modules/.bin/esbuild', '/tmp/extract_tgt_socsc.ts', '--bundle', '--platform=node', '--outfile=/tmp/extract_tgt_socsc.cjs'], check=True)
res = subprocess.run(['node', '/tmp/extract_tgt_socsc.cjs'], capture_output=True, text=True, check=True)
data = json.loads(res.stdout)

all_q = data['ALL_QUESTIONS']
master = data['MASTER_PROBABLE_PAPER']
pyq = data['PYQ_ARCHIVE']
matrix = data['WEIGHTAGE_MATRIX']

assert len(all_q) == 180, f"Expected 180, got {len(all_q)}"
assert len(master) == 120, f"Expected 120, got {len(master)}"
assert len(pyq) == 60, f"Expected 60, got {len(pyq)}"

ids = [q['id'] for q in all_q]
assert ids == list(range(1, 181)), "IDs not 1..180"
codes = [q['code'] for q in all_q]
assert len(set(codes)) == 180, "Duplicate codes"

expected_counts = {row['unitId']: row['predicted2026'] for row in matrix}
actual_counts = {}
for q in master:
    actual_counts[q['unitId']] = actual_counts.get(q['unitId'], 0) + 1
assert actual_counts == expected_counts, f"Mismatch: {actual_counts} vs {expected_counts}"

for q in all_q:
    opts = q['options']
    assert len(opts) == 4, f"Q{q['id']} != 4 opts"
    assert len(set(opts)) == 4, f"Q{q['id']} duplicate options"
    assert q['correctIndex'] in (0, 1, 2, 3), f"Q{q['id']} bad correctIndex"
    for field in ['question', 'solution', *opts]:
        cnt = field.count('$') - field.count('\\$')
        assert cnt % 2 == 0, f"Q{q['id']} unbalanced $ in {field[:80]}"

print("ALL 180 SOCIAL SCIENCE QUESTIONS & STRUCTURE VERIFIED 100%!")
