//prisma migrate dev or prisma db push
const Joi = require("joi");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const ExcelJS = require('exceljs');

//prisma
const { PrismaClient } = require("@prisma/client");
const { join } = require("@prisma/client/runtime/library");
const { update } = require("./playerController");
const prisma = new PrismaClient();

const fs = require("fs");
const fsv = require('fs').promises;
const Loki = require('lokijs');

function generateRandomString() {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@";
    let result = "";

    for (let i = 0; i < 3; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters[randomIndex];
    }

    return result;
}
const path = require('path');
const createCode = async (req, res) => {
    const schema = {
        players: Joi.array().required(),
        num: Joi.number().required(),
    };
    const validateResult = Joi.object(schema).validate(req.body);
    //const dateModifie = new Date();
    if (validateResult.error) res.status(404).send(validateResult.error.message);
    else {
        const PlayersNeedCode = req.body.players
        console.log(PlayersNeedCode)
        

        for (const player of PlayersNeedCode) {
            const code = [];
            const codeToPrint = []
            const getPlayer = await prisma.player.findFirst({
                where: { id: player },
            });

            const hash = generateRandomString() + "@"
            const newData = {
                PlayerName: player,
                PlayerId: player,
                hash: hash,
            };
            const filePath = path.resolve(__dirname, '../code/new/players/playersSE.json')
            const fileData = fs.readFileSync(filePath, 'utf-8');
            const jsonData = JSON.parse(fileData)


            if (!Array.isArray(jsonData)) jsonData = [];
            jsonData.push(newData);

            // Write the updated JSON back to the file
            fs.writeFileSync(filePath, JSON.stringify(jsonData, null, 2), 'utf-8');
            console.log("writeFile")

            //creaet code

            async function writeFileAsync(fileName, data) {
                try {
                    await fsv.writeFile(fileName, data);
                    console.log('Data written successfully!');
                } catch (err) {
                    console.error(err);
                }
            }

            // ... (validation and error handling)
            const serial = req.body.num;

            for (let i = 0; i < serial; i++) {
                const newHash = generateHash(
                    i + new Date().toISOString + Math.random() * (10 ^ 7) + serial
                );
                // await prisma.cart.create({
                //   data: { playerId, serial: newHash, cost, isDollar: 1, HMDollar: req.body.HMDollar },
                // });
                const cap = newHash + hash
                const codeData = {
                    serial: cap.toUpperCase(),
                    userId: null,
                    isDollor: 0,
                    HMDollar: 0,
                }
                code.push(codeData);
                
                codeToPrint.push(cap.toUpperCase());
            }
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Codes');

            worksheet.columns = [
              { header: 'Serial Codes', key: 'code', width: 30 }
            ];
            codeToPrint.forEach(code => {
            worksheet.addRow({ code: code });
            });

            await workbook.xlsx.writeFile(`code/new/serials/excel/${getPlayer.name}-${getPlayer.id}-${hash}-14050322.xlsx`)
           .then(() => {
            console.log('Excel file written successfully!', player);
            })
            .catch(error => { 
             console.error(error);
             });

            // const jsonString = JSON.stringify(codeToPrint);
            // await writeFileAsync(`code/new/serials/${getPlayer.name}-${getPlayer.id}-${hash}-14040303.json`, jsonString)
            //     .then(() => {
            //         // کدی که بعد از نوشتن فایل اجرا شود
            //         console.log('Data written successfully!', player);
            //     })
            //     .catch(error => { 
            //         console.error(error);
            //     });

            const jsonString1 = JSON.stringify(code);
            await writeFileAsync(`code/new/serialsToPrint/${player}-${hash}.json`, jsonString1)
                .then(() => {
                    // کدی که بعد از نوشتن فایل اجرا شود
                    console.log('Data written successfully!', player);
                })
                .catch(error => {
                    console.error(error);
                });
        }
    }
};

function generateHash(input) {
    return crypto.createHash("sha256").update(input).digest("hex").slice(0, 6); // Get the first 10 characters
}

const getId = async (req, res) => {
    const base = 6050
    let i = 0
    let code = []
    while (i < 100) {
        console.log("Count is: " + i);
        i++; // مقدار شمارنده را افزایش می‌دهیم
        code.push(base + i)
    }
    // console.log(code)
    res.send(code)
}

module.exports = {
    // checkCode,
    createCode,
    getId 
};

