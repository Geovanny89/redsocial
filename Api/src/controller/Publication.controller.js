const { matchedData } = require('express-validator');
const Publication = require('../models/Publication/Publication');
const User = require('../models/User/User');



const createPublication = async (req, res) => {
  try {
    const data = matchedData(req);

    const publication = await Publication.create({
      message: data.message,
      userId: data.userId
    });
    const publicationWithUser = await Publication.findByPk(publication.id, {
      include: {
        model: User,
        attributes: ['id', 'name', 'lastName', 'email']
      }
    });

    res.status(201).json(publicationWithUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getPublications = async (req, res) => {
  try {
    const publications = await Publication.findAll({
      include: {
        model: User,
        attributes: ['id', 'name', 'lastName', 'email']
      },
      order: [['createdAt', 'DESC']]
    });

    res.json(publications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPublication,
  getPublications
};
