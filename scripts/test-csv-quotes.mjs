import assert from "node:assert/strict";
import test from "node:test";
import { parseExportText, serializeEventsToCsv } from "./export-utils.mjs";

test("CSV imports preserve quoted text and reject misplaced quotes", () => {
  const csv = serializeEventsToCsv([
    { event_id: "one", agent_name: 'A "quoted", name\nwith a newline' },
  ]);
  assert.equal(
    parseExportText(csv, "fixture").events[0].agent_name,
    'A "quoted", name\nwith a newline',
  );
  assert.throws(
    () => parseExportText(csv.replace("one,", 'o"n"e,'), "fixture"),
    /quote inside an unquoted field/,
  );
  assert.throws(
    () => parseExportText(csv.replace('newline"', 'newline"oops'), "fixture"),
    /unexpected text after a quoted field/,
  );
});
