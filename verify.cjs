// Run from the repository root with Node. No packages or external services.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const app = html.split("<script>")[1].split("</script>")[0];
new vm.Script(app);
new vm.Script(fs.readFileSync("sw.js", "utf8"));
const {validate, all} = vm.runInNewContext(
  app.slice(0, app.indexOf("function showSource")) +
  "\n({validate:validateProgress,all:ALL})",
  {location:{pathname:"/",protocol:"https:"},localStorage:{getItem:()=>null}}
);
assert.equal(new Set(all.map(m=>m.id)).size, all.length);
for (const m of all) {
  for (const dep of m.deps) assert(all.some(t=>t.id===dep), "Unknown dependency " + dep);
}
const data = JSON.parse(fs.readFileSync("progress.json", "utf8"));
const keys = validate(data);
const sample = {...data, milestones:{P0:{tasks:[0], acceptance:{0:"Sample test passed"}, limitations:[]}}};
assert.equal(validate(sample).size, 2);
for (const patch of [{tasks:[99]}, {tasks:[0,0]}, {acceptance:{0:" "}}, {acceptance:{99:"Bad index"}}]) {
  assert.throws(()=>validate({...sample,milestones:{P0:{...sample.milestones.P0,...patch}}}));
}
for (const id of ["unknown","P1"]) {
  assert.throws(()=>validate({...sample,milestones:{[id]:sample.milestones.P0}}));
}
console.log("Validated", all.length, "milestones and", keys.size, "published checks. Negative tests passed.");
