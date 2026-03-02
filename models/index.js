const { dynamodb } = require("../utils/aws-helper");
const { v4: uuidv4 } = require("uuid");

const tableName = "Subject";

const SubjectModel = {
  getSubjects: async () => {
    const params = { TableName: tableName };
    try {
      const subjects = await dynamodb.scan(params).promise();
      return subjects.Items;
    } catch (error) {
      console.error("Error getting subjects:", error);
      throw error;
    }
  },

  getOneSubject: async subjectId => {
    const params = {
      TableName: tableName,
      KeyConditionExpression: "id = :id",
      ExpressionAttributeValues: { ":id": subjectId }
    };
    try {
      const data = await dynamodb.query(params).promise();
      return data.Items[0];
    } catch (error) {
      console.error("Error getting one subject:", error);
      throw error;
    }
  },

  createSubject: async subjectData => {
    const subjectId = uuidv4();
    const params = {
      TableName: tableName,
      Item: {
        id: subjectId,
        name: subjectData.name,
        type: subjectData.type,
        semester: subjectData.semester,
        faculty: subjectData.faculty,
        image: subjectData.image,
      }
    };
    try {
      await dynamodb.put(params).promise();
      return { id: subjectId, ...subjectData };
    } catch (error) {
      console.error("Error creating subject:", error);
      throw error;
    }
  },

  updateSubject: async (subjectId, subjectData) => {
    const params = {
      TableName: tableName,
      Key: { id: subjectId, name: subjectData.name },
      UpdateExpression: "set #t = :type, #s = :semester, #f = :faculty, #i = :image",
      ExpressionAttributeNames: {
        "#t": "type", "#s": "semester", "#f": "faculty", "#i": "image"
      },
      ExpressionAttributeValues: {
        ":type": subjectData.type,
        ":semester": subjectData.semester,
        ":faculty": subjectData.faculty,
        ":image": subjectData.image
      },
      ReturnValues: "ALL_NEW"
    };
    try {
      const updatedSubject = await dynamodb.update(params).promise();
      return updatedSubject.Attributes;
    } catch (error) {
      console.error("Error updating subject:", error);
      throw error;
    }
  },

  deleteSubject: async (subjectId, name) => {
    const params = {
      TableName: tableName,
      Key: { id: subjectId, name: name }
    };
    try {
      await dynamodb.delete(params).promise();
      return { id: subjectId };
    } catch (error) {
      console.error("Error deleting subject:", error);
      throw error;
    }
  }
};

module.exports = SubjectModel;