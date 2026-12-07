import assert from "node:assert/strict";
import test from "node:test";
import { parseExportText, serializeEventsToCsv } from "./export-utils.mjs";

test("CSV exports may start with a UTF-8 byte order mark", () => {
  const csv = serializeEventsToCsv([
    {
      event_id: "event-1",
      participant_id: "participant-1",
      event_type: "decision",
      timestamp_ms: 123,
      agent_name: "Example, Inc.",
    },
  ]);

  const original = parseExportText(csv, "plain CSV");
  assert.equal(original.format, "csv");
  assert.equal(original.events[0].agent_name, "Example, Inc.");
  assert.deepEqual(parseExportText(`\uFEFF${csv}`, "CSV with BOM"), original);
  assert.throws(
    () => parseExportText(`\uFEFFwrong_column\nvalue`, "invalid CSV"),
    /CSV header does not match/,
  );
});
