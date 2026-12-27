const items = $input.all();
const result = new Map();

for (const [index, item] of items.entries()) {
  const row = item.json;
  const key = String(row.번호 ?? "").trim();

  if (!key) {
    throw new Error("업무 번호가 없습니다.");
  }

  const old = result.get(key);
  const priority = row.긴급도 === "긴급" ? 1 : 0;
  const oldPriority = old?.json.긴급도 === "긴급" ? 1 : 0;

  if (!old || priority > oldPriority ||
      (priority === oldPriority &&
       row.접수일 > old.json.접수일)) {
    result.set(key, {
      json: row,
      pairedItem: { item: index }
    });
  }
}

return [...result.values()];
