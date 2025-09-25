let students = [
  { ra: '1001', nome: 'Ana', turma: 'A', cursos: ['Excel Básico'] },
  { ra: '1002', nome: 'Bruno', turma: 'B', cursos: [] },
];

const getAll = () =>
  students.map(({ ra, nome, turma }) => ({ ra, nome, turma }));

const findByRa = (ra) => students.find((s) => s.ra === String(ra));

const create = ({ ra, nome, turma }) => {
  if (findByRa(ra)) return { error: 'RA já cadastrado' };
  const novo = { ra: String(ra), nome: String(nome), turma: String(turma), cursos: [] };
  students.push(novo);
  return novo;
};

const updateByRa = (ra, { nome, turma }) => {
  const s = findByRa(ra);
  if (!s) return null;
  if (nome !== undefined) s.nome = String(nome);
  if (turma !== undefined) s.turma = String(turma);
  return s;
};

const deleteByRa = (ra) => {
  const i = students.findIndex((s) => s.ra === String(ra));
  if (i === -1) return false;
  students.splice(i, 1);
  return true;
};

const addCourse = (ra, curso) => {
  const s = findByRa(ra);
  if (!s) return null;
  s.cursos.push(String(curso));
  return s;
};

const updateCourse = (ra, index, novoCurso) => {
  const s = findByRa(ra);
  if (!s) return null;
  const i = Number(index);
  if (Number.isNaN(i) || i < 0 || i >= s.cursos.length) return undefined;
  s.cursos[i] = String(novoCurso);
  return s;
};

const removeCourse = (ra, index) => {
  const s = findByRa(ra);
  if (!s) return null;
  const i = Number(index);
  if (Number.isNaN(i) || i < 0 || i >= s.cursos.length) return undefined;
  s.cursos.splice(i, 1);
  return s;
};

module.exports = {
  getAll, findByRa, create, updateByRa, deleteByRa,
  addCourse, updateCourse, removeCourse
};
