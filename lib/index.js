import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "项目排期估算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "project_schedule",
    description: "项目排期估算：按参数精确计算，返回详细结果。",
    parameters: {"days":{"type":"number","required":true,"description":"预计天数"},"team_size":{"type":"number","description":"团队人数，默认1"},"buffer_pct":{"type":"number","description":"缓冲比例%，默认20"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const days = Number(a.days), team = Number(a.team_size || 1), buffer = Number(a.buffer_pct || 20) / 100;
  const total = days * team;
  const withBuffer = Math.ceil(total * (1 + buffer));
  return { output: { days, team_size: team, person_days: r2(total), with_buffer_days: withBuffer, note: "人日=天数×人数，预留20%缓冲应对需求变更与风险。排期建议按人日评估而非只看日历天数。" } };
})(args),
  }));
}

export { apply, inject, name };
