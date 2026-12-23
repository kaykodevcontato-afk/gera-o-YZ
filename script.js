const yearRange = document.getElementById("yearRange");
const yearOutput = document.getElementById("yearOutput");
const middleYear = document.getElementById("middleYear");

function getStage(age) {
  if (age < 0) return ["Ainda não havia nascido neste ano.", "Antes do nascimento"];
  if (age === 0) return ["Nascimento: o começo de uma trajetória que ainda vai ganhar forma.", "Bebê"];
  if (age <= 2) return ["Primeiros anos: descobertas iniciais e desenvolvimento.", "Primeira infância"];
  if (age <= 5) return ["Infância: brincadeiras, descobertas e primeiros aprendizados.", "Infância"];
  if (age <= 11) return ["Infância: escola, amizades e construção de referências.", "Infância"];
  if (age <= 14) return ["Pré-adolescência: novas perguntas, interesses e mudanças.", "Pré-adolescência"];
  if (age <= 17) return ["Adolescência: descobrindo responsabilidades, interesses e o mundo ao redor.", "Adolescência"];
  if (age <= 24) return ["Vida adulta jovem: escolhas, autonomia e novas experiências.", "Vida adulta jovem"];
  if (age <= 39) return ["Vida adulta: diferentes responsabilidades, mudanças e aprendizados.", "Vida adulta"];
  return ["Uma trajetória com muitas etapas e experiências acumuladas.", "Outra etapa da vida"];
}

function updateTimeline() {
  const year = Number(yearRange.value);
  const ageA = year - 1988;
  const ageB = year - 2004;
  yearOutput.value = year;
  yearOutput.textContent = year;
  middleYear.textContent = year;

  const [textA, stageA] = getStage(ageA);
  const [textB, stageB] = getStage(ageB);

  document.getElementById("ageA").innerHTML = `${ageA} <small>${ageA === 1 ? "ano" : "anos"}</small>`;
  document.getElementById("ageB").innerHTML = `${ageB < 0 ? "—" : ageB} <small>${ageB === 1 ? "ano" : "anos"}</small>`;
  document.getElementById("phaseA").textContent = textA;
  document.getElementById("phaseB").textContent = textB;
  document.getElementById("captionA").textContent = `Fase aproximada: ${stageA}`;
  document.getElementById("captionB").textContent = `Fase aproximada: ${stageB}`;
  document.getElementById("progressA").style.width = `${Math.max(0, Math.min(100, ageA / 40 * 100))}%`;
  document.getElementById("progressB").style.width = `${Math.max(0, Math.min(100, ageB / 40 * 100))}%`;
}
yearRange.addEventListener("input", updateTimeline);
updateTimeline();
