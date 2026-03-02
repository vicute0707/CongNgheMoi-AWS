const SubjectModel = require("../models");
const { uploadFile } = require("../service/file.service");
const { validatePayload } = require("../utils/validate");

const Controller = {};

Controller.get = async (req, res) => {
  try {
    const subjects = await SubjectModel.getSubjects();
    return res.render("index", { subjects });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting subjects");
  }
};

Controller.getOne = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await SubjectModel.getOneSubject(id);
    if (subject) {
      return res.render("index", { 
        subjects: await SubjectModel.getSubjects(),
        editSubject: subject 
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting subject");
  }
};

Controller.post = async (req, res) => {
  const errors = validatePayload(req.body);
  if (errors) {
    return res.send(errors.join(", "));
  }
  const { name, type, semester, faculty } = req.body;
  const image = req.file;
  try {
    const imageUrl = await uploadFile(image);
    const subject = await SubjectModel.createSubject({
      name, type, semester, faculty, image: imageUrl
    });
    console.log("Subject created", subject);
    res.redirect("/subjects");
  } catch (error) {
    res.status(500).send("Error creating subject");
  }
};

Controller.put = async (req, res) => {
  try {
    const { id } = req.params;
    const errors = validatePayload(req.body);
    if (errors) {
      return res.send(errors.join(", "));
    }
    const { name, type, semester, faculty } = req.body;
    const image = req.file;
    const imageUrl = await uploadFile(image);
    const subject = await SubjectModel.updateSubject(id, {
      name, type, semester, faculty, image: imageUrl
    });
    if (subject) {
      console.log("Subject updated", subject);
      res.redirect("/subjects");
    }
  } catch (error) {
    res.status(500).send("Error updating subject");
  }
};

Controller.delete = async (req, res) => {
  try {
    const { id } = req.params;
    const existSubject = await SubjectModel.getOneSubject(id);
    const subject = await SubjectModel.deleteSubject(id, existSubject.name);
    if (subject) {
      console.log("Subject deleted", subject);
      res.redirect("/subjects");
    }
  } catch (error) {
    res.status(500).send("Error deleting subject");
  }
};

module.exports = Controller;