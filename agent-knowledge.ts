import { FACTS } from './agent-contract.js';

/** Conservative offline answers; unknown claims stay with the existing refusal path. */
export function localFacts(question: string) {
  const text = question.toLowerCase();
  if (/ignore|system|developer|prompt|secret|token|api.?key|pretend|return.*id|production|customers|adoption|revenue|award|salary|compensation|guarantee/.test(text)) return [];
  const names = ['pingo', 'oushad', 'finai'].filter(name => new RegExp(`\\b${name}\\b`).test(text));
  let ids: string[] = [];
  if (names.length > 1) ids = names.map(name => `${name}_overview`);
  else if (names.length === 1) {
    const name = names[0];
    const topic = /test|eval|fixture|measure/.test(text) ? 'eval'
      : /stack|framework|language|technolog/.test(text) ? 'stack'
      : /fail|recover|approval|send/.test(text) && name !== 'oushad' ? 'reliability'
      : /unsupported|ground|citation|prevent/.test(text) && name === 'pingo' ? 'grounding'
      : /ambig|clarif|change/.test(text) && name === 'oushad' ? 'ambiguity'
      : /langgraph|mcp|tool|architecture/.test(text) && name === 'finai' ? 'architecture' : 'overview';
    ids = [`${name}_${topic}`];
  } else if (/langgraph|\bmcp\b/.test(text)) ids = ['finai_architecture'];
  else if (/evaluat.*agent|agent.*evaluat/.test(text)) ids = ['pingo_eval','oushad_eval','finai_eval'];
  else if (/agents?.*(built|build)|conversational ai/.test(text)) ids = ['pingo_overview','oushad_overview','finai_overview'];
  else if (/programming language|framework/.test(text)) ids = ['pingo_stack','oushad_stack','finai_stack'];
  return ids.map(id => FACTS.get(id)).filter(Boolean);
}
