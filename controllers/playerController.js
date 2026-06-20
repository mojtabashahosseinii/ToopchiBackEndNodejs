//prisma migrate dev or prisma db push
const Joi = require("joi");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const jwt = require("jsonwebtoken");

//prisma
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
//

const create = async (req, res) => {
  const schema = {
    name: Joi.string().required(),
    session: Joi.string().required(),
    serial: Joi.string().allow(),
    qrCode: Joi.string().allow(),
    teamId: Joi.number().required(),
    nationality: Joi.string().required(),
    isNationality: Joi.boolean().required(),
    color: Joi.string().allow(),
    defence: Joi.number().required(),
    attack: Joi.number().required(),
    type: Joi.string().required(),
    // imgUrl: Joi.string().required(),
    position: Joi.string().required(),
    control: Joi.string().required(),
    overal: Joi.string().required(),
  };
  // console.log(0);

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }
    if (!req.file) {
      return res.status(400).send("Photo is required");
    }
    const imgUrl = `/${req.file.filename}`;

    // console.log(1);
    const name = req.body.name;
    const session = req.body.session;
    const serial = req.body.serial;
    const qrCode = req.body.qrCode;
    const teamId = parseInt(req.body.teamId);
    const type = req.body.type;
    const nationality = req.body.nationality;
    const isNationality =
      req.body.isNationality == "true" || req.body.isNationality == "True";
    const color = req.body.color;
    const defence = parseInt(req.body.defence);
    const attack = parseInt(req.body.attack);
    const control = parseInt(req.body.control);
    const overal = parseInt(req.body.overal);
    // const imgUrl = req.body.imgUrl;
    const position = req.body.position;

    //

    //
    const data = {
      name,
      session,
      teamId,
      nationality,
      isNationality,
      color,
      defence,
      attack,
      imgUrl,
      position,
      control,
      overal,
    };
    if (serial) data.serial = serial;
    if (qrCode) data.qrCode = qrCode;
    // console.log(2, data);
    const getPlayerByName = await prisma.player.findFirst({
      where: { name: name },
    });

    // console.log(3);
    if (getPlayerByName) res.status(404).send("بازیکن قبلا ثبت شده است");
    else {
      const newPlayer = await prisma.player.create({
        data: data,
      });
      // console.log(4);
      res.status(201).json(newPlayer);
    }
  } catch (error) {
    // console.log(error);
    res.status(500).json({ error: JSON.parse(error) });
  }
};

const _delete = async (req, res) => {
  const schema = {
    id: Joi.number().required(),
  };
  const validateResult = Joi.object(schema).validate(req.body);
  if (validateResult.error) res.status(404).send(validateResult.error.message);
  else {
    const deletedPlayer = await prisma.player.delete({
      where: {
        id: req.body.id, // Replace with the ID of the record you want to delete
      },
    });
    // console.log(deletedPlayer);
    res.status(200).json({ deletedPlayer });
  }
};

const getAll = async (req, res) => {
  const allPlayers = await prisma.player
    .findMany
    // {
    // include: {
    //   posts: true,
    //   profile: true,
    // },  }
   ({
      orderBy :{
        id : 'desc'
      }
    });
  res.status(200).json({ players: allPlayers });
};

const read = async (req, res) => {
  const schema = {
    id: Joi.number().required(),
  };
  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const getPlayerById = await prisma.player.findUnique({
      where: { id: req.body.id },
    });

    res.status(200).json({ getPlayerById });
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

const update = async (req, res) => {
  const schema = {
    id: Joi.number().required(),
    name: Joi.string().required(),
    session: Joi.string().required(),
    serial: Joi.string().allow(),
    qrCode: Joi.string().allow(),
    teamId: Joi.number().required(),
    nationality: Joi.string().required(),
    isNationality: Joi.boolean().required(),
    color: Joi.string().allow(),
    defence: Joi.number().required(),
    attack: Joi.number().required(),
    type: Joi.string().required(),
    // imgUrl: Joi.string().required(),
    position: Joi.string().required(),
    control: Joi.string().required(),
    overal: Joi.string().required(),
  };
  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const id = parseInt(req.body.id);
    const name = req.body.name;
    const session = req.body.session;
    const serial = req.body.serial;
    const qrCode = req.body.qrCode;
    const teamId = parseInt(req.body.teamId);
    const type = req.body.type;
    const nationality = req.body.nationality;
    const isNationality =
      req.body.isNationality == "true" || req.body.isNationality == "True";
    const color = req.body.color;
    const defence = parseInt(req.body.defence);
    const attack = parseInt(req.body.attack);
    const control = parseInt(req.body.control);
    const overal = parseInt(req.body.overal);
    const imgUrl = `/${req.file.filename}`;
    const position = req.body.position;

    const data = {
      name,
      session,
      teamId,
      nationality,
      isNationality,
      color,
      defence,
      attack,
      imgUrl,
      position,
      control,
      overal,
    };
    if (serial) data.serial = serial;
    if (qrCode) data.qrCode = qrCode;
    // console.log(0, data);
    const existingPlayer = await prisma.player.findUnique({
      where: { id: id }, // Check if a profile exists with the user ID
    });

    // console.log(0, existingPlayer);

    if (existingPlayer) {
      // console.log(1);
      // const updatedPlayer = await prisma.player.update({
      //   where: { id: id }, // Update the existing profile with the user ID
      //   data: data, // Update specific fields
      // });
      res.status(201).json(updatedPlayer);
    } else {
      res.status(400).json({ error: "user not found" });
    }
  } catch (error) {
    // console.log(error);
    res.status(500).json({ error });
  }
};

//
const createTest = async (req, res) => {
  // console.log(0);

  try {
    const teamsData = [
      { name: "Miami", leage: "America", logo: "/miami.jpg" },
      { name: "Man City", leage: "La Liga", logo: "/logo.jpg" },
      {
        name: "Inter Milaan",
        leage: "Serie A",
        logo: "/logo.jpg",
      },
    ];

    const newTeams = await prisma.team.createMany({
      data: teamsData,
      skipDuplicates: true,
    });
    // console.log(newTeams);

    const playersData = [
      {
        name: "Lionel Messi",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 26,
        nationality: "Argentina",
        isNationality: false,
        color: "red",
        defence: 33,
        attack: 87,
        overal: 90,
        control: 94,
        imgUrl: "/143.webp",
        position: "FORWARD",
      },
      {
        name: "Nathan Ake'",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 27,
        nationality: "France",
        isNationality: false,
        color: "blue",
        defence: 82,
        attack: 53,
        overal: 81,
        control: 74,
        imgUrl: "/157.webp",
        position: "DEFENDER",
      },
      {
        name: "Alison Becker",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 4,
        nationality: "Brasilia",
        isNationality: false,
        color: "green",
        defence: 87,
        attack: 46,
        overal: 89,
        control: 89,
        imgUrl: "/165.webp",
        position: "GOALKEEPER",
      },
      {
        name: "Trent Alexanser Arnold",
        session: "20223-4",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 4,
        nationality: "England",
        isNationality: false,
        color: "blue",
        defence: 80,
        attack: 69,
        overal: 86,
        control: 79,
        imgUrl: "/171.webp",
        position: "DEFENDER",
      },
      {
        name: "Marco Asensio",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 9,
        nationality: "Spain",
        isNationality: false,
        color: "red",
        defence: 43,
        attack: 81,
        overal: 83,
        control: 83,
        imgUrl: "/176.webp",
        position: "FORWARD",
      },
      {
        name: "Nicolo Barella",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 28,
        nationality: "Italy",
        isNationality: false,
        color: "yellow",
        defence: 78,
        attack: 78,
        overal: 86,
        control: 85,
        imgUrl: "/177.webp",
        position: "MIDFIELDER",
      },
      {
        name: "Luka Modrić",
        session: "2024",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 1,
        nationality: "Croatia",
        isNationality: false,
        color: "white",
        defence: 70,
        attack: 80,
        overal: 83,
        control: 100,
        imgUrl: "url",
        position: "MIDFIELDER",
      },
      {
        name: "Jude Bellingham",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 2,
        nationality: "England",
        isNationality: false,
        color: "Yellow",
        defence: 78,
        attack: 75,
        overal: 86,
        control: 85,
        imgUrl: "/181.webp",
        position: "MIDFIELDER",
      },
      {
        name: "Bernardo Silva",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 27,
        nationality: "Spain",
        isNationality: false,
        color: "yellow",
        defence: 70,
        attack: 78,
        overal: 88,
        control: 92,
        imgUrl: "/182.webp",
        position: "GOALKEEPER",
      },
      {
        name: "Kevin De Bruyne",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 27,
        nationality: "Bellingham",
        isNationality: false,
        color: "yellow",
        defence: 65,
        attack: 88,
        overal: 91,
        control: 87,
        imgUrl: "/195.webp",
        position: "MIDFIELDER",
      },
      {
        name: "Matthijs De Light",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 5,
        nationality: "France",
        isNationality: false,
        color: "blue",
        defence: 85,
        attack: 61,
        overal: 86,
        control: 68,
        imgUrl: "/200.webp",
        position: "DEFENDER",
      },
      {
        name: "Edvardo Camavinga",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 2,
        nationality: "France",
        isNationality: false,
        color: "yellow",
        defence: 76,
        attack: 68,
        overal: 82,
        control: 82,
        imgUrl: "/186.webp",
        position: "MIDFIELDER",
      },
      // Add similar data for other teams and players

      {
        name: "Daniel carvajal",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 2,
        nationality: "England",
        isNationality: false,
        color: "blue",
        defence: 78,
        attack: 56,
        overal: 82,
        control: 79,
        imgUrl: "187.webp",
        position: "DEFENDER",
      },
      {
        name: "Alphonso Davies",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 5,
        nationality: "Portugal",
        isNationality: false,
        color: "blue",
        defence: 74,
        attack: 66,
        overal: 83,
        control: 84,
        imgUrl: "/191.webp",
        position: "DEFENDER",
      },
      {
        name: "Rodrigo Javier De Paul",
        session: "2023-24",
        serial: "serial",
        qrCode: "qrCode",
        teamId: 5,
        nationality: "Argentina",
        isNationality: false,
        color: "yellow",
        defence: 75,
        attack: 77,
        overal: 8843,
        control: 82,
        imgUrl: "/204.webp",
        position: "MIDFIELDER",
      },
      //
    ];

    const newPlayaers = await prisma.player.createMany({
      data: playersData,
      skipDuplicates: true,
    });
    // console.log(newPlayaers);
    res.status(200).json({ newPlayaers, newTeams });
  } catch (error) {
    // console.log(error);
    res.status(500).json({ error });
  }
};

module.exports = {
  create,
  getAll,
  read,
  update,
  _delete,
  createTest,
};
