const Student = require('../models/studentModel');

const listAll = (req, res) => res.json(Student.getAll());

const getOne = (req, res) => {
  const s = Student.findByRa(req.params.ra);
  if (!s) return res.status(404).json({ message: 'Aluno não encontrado' });
  res.json(s);
};

const create = (req, res) => {
  const { ra, nome, turma } = req.body;
  if (!ra || !nome || !turma) {
    return res.status(400).json({ message: 'ra, nome e turma são obrigatórios' });
  }
  const out = Student.create({ ra, nome, turma });
  if (out?.error) return res.status(409).json({ message: out.error });
  res.status(201).json(out);
};

const update = (req, res) => {
  const updated = Student.updateByRa(req.params.ra, req.body);
  if (!updated) return res.status(404).json({ message: 'Aluno não encontrado' });
  res.json(updated);
};

const remove = (req, res) => {
  const ok = Student.deleteByRa(req.params.ra);
  if (!ok) return res.status(404).json({ message: 'Aluno não encontrado' });
  res.status(204).send();
};

const addCourse = (req, res) => {
  const { curso } = req.body;
  if (!curso) return res.status(400).json({ message: 'curso é obrigatório' });
  const s = Student.addCourse(req.params.ra, curso);
  if (s === null) return res.status(404).json({ message: 'Aluno não encontrado' });
  res.status(201).json(s);
};

const updateCourse = (req, res) => {
  const { curso } = req.body;
  if (!curso) return res.status(400).json({ message: 'curso é obrigatório' });
  const s = Student.updateCourse(req.params.ra, req.params.index, curso);
  if (s === null) return res.status(404).json({ message: 'Aluno não encontrado' });
  if (s === undefined) return res.status(400).json({ message: 'índice de curso inválido' });
  res.json(s);
};

const removeCourse = (req, res) => {
  const s = Student.removeCourse(req.params.ra, req.params.index);
  if (s === null) return res.status(404).json({ message: 'Aluno não encontrado' });
  if (s === undefined) return res.status(400).json({ message: 'índice de curso inválido' });
  res.json(s);
};

module.exports = {
  listAll, getOne, create, update, remove,
  addCourse, updateCourse, removeCourse
};
