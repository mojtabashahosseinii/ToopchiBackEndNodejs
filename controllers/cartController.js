//prisma migrate dev or prisma db push
const Joi = require("joi");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const path1 = require("path");

//prisma
const { PrismaClient } = require("@prisma/client");
const cartModel = require("../models/cartModel");
const prisma = new PrismaClient();
//

const create = async (req, res) => {
  const schema = {
    playerId: Joi.number().required(),
    cost: Joi.number().required(),
    count: Joi.number().required(),
    prefix: Joi.string().length(2).required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const playerId = req.body.playerId;
    const cost = req.body.cost;
    const count = req.body.count;
    const prefix = req.body.count;

    const isExistPlayer = await prisma.player.findFirst({
      where: { id: playerId },
    });

    const allPlayers = await prisma.player.findMany();

    if (!isExistPlayer) {
      res.status(404).send("بازیکن ثبت نشده است");
      return;
    } else {
      let newCartList = [];
      for (let i = 0; i < count; i++) {
        // console.log(i);
        let isExist = true;
        let newHash = "";
        while (isExist) {
          newHash = generateHash(
            i + new Date().toISOString + Math.random() * (10 ^ 7) + prefix
          );
          newHash = newHash[0] + prefix + newHash.slice(1);

          isExist = await prisma.cart.findFirst({
            where: { serial: newHash },
          });

          // console.log(i, newHash, isExist);
        }
        // console.log({ playerId, serial: newHash, cost });
        const newCart = await prisma.cart.create({
          data: { playerId, serial: newHash, cost },
        });
        newCartList.push(newCart);
      }
      res.status(201).json({ carts: newCartList });
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};


// const serials = require("./cart.json")
// const serialsxxx = require("../response1.json")
// const players = require("./player.json")
// const fs = require('fs');
// const path = require('path');
// const oldCode = async (req, res) => {
//   const folderPath = './controllers/player2'; // جایگزین کنید با مسیر واقعی فولدر


//   function listJsonFiles(folderPath) {
//     const files = fs.readdirSync(folderPath);
//     const jsonFiles = files.filter(file => path.extname(file) === '.json');
//     const dataArray = [];

//     jsonFiles.forEach(file => {
//       const filePath = path.join(folderPath, file);
//       const data = fs.readFileSync(filePath, 'utf8');
//       const jsonData = JSON.parse(data);
//       dataArray.push({
//         [file.split('.')[0]]: jsonData // نام فایل بدون پسوند به عنوان کلید
//       });
//     });

//     return jsonFiles;
//   }

//   const result = listJsonFiles(folderPath);

//   // console.log(result.length)

//   // fs.writeFileSync('response1.json', JSON.stringify(result, null, 2));

//   // console.log("serialsxxx.length" , players) 
//   // console.log(serialsxxx[0]['Achraf Hakimi']) 

//   // console.log("firstvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv")
//   // serialsxxx.map((x, index) => {
//   //   // result.map((z) => {
//   //   //   console.log(serialsxxx[index][z.split(".")[0]])
//   //   // })
//   //   // console.log(result[index] , x[result[index].split(".")[0]] , players.find((f) => (f.name ==result[index].split(".")[0])))
//   //   console.log(result[index].split(".")[0], players[2].data.map((f) => (f.name)))
//   //   // players[2].data.find((f) => (f.name == result[index].split(".")[0]))
//   // })


//   //while

//   let count = 0;
//   let i = 0;
//   const cost = 0
//   while (count < serialsxxx.length) {
//     const sina = players[2].data.find((x) => (x.name === result[count].split(".")[0])) ? players[2].data.find((x) => (x.name === result[count].split(".")[0])).id : null
//     const playerId = players[2].data.find((x) => (x.name === result[count].split(".")[0])) ? Number(players[2].data.find((x) => (x.name === result[count].split(".")[0])).id) : null
//     // const sina = players[2].data.find((x) => (x.name === result[count].split(".")[0])) 
//     // console.log("Count:", result[count].split(".")[0] , serialsxxx[count][result[count].split(".")[0]] , sina);
//     // console.log( "Count:", count, result[count].split(".")[0], sina);

//       console.log( "Count:", count, result[count].split(".")[0], sina);

//     // .map((x) => (x.Output))
//     i = 0


//     // console.log(serialsxxx[count][result[count].split(".")[0]])
//     while (i < serialsxxx[count][result[count].split(".")[0]].length) {
//       await prisma.cart.create({
//         data: { playerId, serial: serialsxxx[count][result[count].split(".")[0]][i].Output, cost, isDollar: 0, HMDollar: 0 },
//       });
//       // console.log(playerId)
//       // console.log(i)
//       i++;
//     }

//     count++;
//   }



// };
const oldCode = async (req, res) => {
  const schema = {
    playerId: Joi.number().required(),
    cost: Joi.number().required(),
    serial: Joi.string().required(),
    // count: Joi.number().required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const playerId = req.body.playerId;
    const cost = req.body.cost;
    const serial = req.body.serial;

    const isExistPlayer = await prisma.player.findFirst({
      where: { id: playerId },
    });

    if (!isExistPlayer) {
      res.status(404).send("بازیکن ثبت نشده است");
      return;
    } else {
      var i = 0
      while (i < serials.length) {
        await prisma.cart.create({
          data: { playerId, serial: serials[i].Output, cost, isDollar: 0, HMDollar: 0 },
        });
        i++;
      }
      res.send("کدهای قدیمی با موفقیت افزوده شد")
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};


const dollorCart = async (req, res) => {
  const schema = {
    playerId: Joi.number().required(),
    cost: Joi.number().required(),
    serial: Joi.number().required(),
    isDollar: Joi.number().required(),
    HMDollar: Joi.number().required()
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    // res.send("dioooo")

    const playerId = req.body.playerId;
    const cost = req.body.cost;
    const serial = req.body.serial;

    const isExistPlayer = await prisma.player.findFirst({
      where: { id: playerId },
    });

    if (!isExistPlayer) {
      res.status(404).send("بازیکن ثبت نشده است");
      return;
    } else {
      var i = 0
      while (i < serial) {
        const newHash = generateHash(
          i + new Date().toISOString + Math.random() * (10 ^ 7) + req.body.serial
        );
        await prisma.cart.create({
          data: { playerId, serial: newHash, cost, isDollar: 1, HMDollar: req.body.HMDollar },
        });
        i++;
      }
      res.send("کدهای دلاری با موفقیت افزوده شد")
    }
  } catch (error) {
    res.status(500).json({ error });
    // console.log(error)
  }
};

const _delete = async (req, res) => {
  const schema = {
    id: Joi.number().required(),
  };
  const validateResult = Joi.object(schema).validate(req.body);
  if (validateResult.error) res.status(404).send(validateResult.error.message);
  else {
    const deletedCart = await prisma.cart.delete({
      where: {
        id: id, // Replace with the ID of the record you want to delete
      },
    });
    // console.log(deletedCart);
    res.status(200).json({ deletedCart });
  }
};

const getAll = async (req, res) => {
  const allCart = await prisma.cart.findMany();
  res.status(200).json({ palayers: allCart });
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

    const getCartById = await prisma.cart.findUnique({
      where: { id: req.body.id },
    });

    res.status(200).json({ getCartById });
  } catch (error) {
    res.status(500).json({ error: error });
  }
};

const update = async (req, res) => {
  const schema = {
    id: Joi.number().required(),
    playerId: Joi.number().required(),
    cost: Joi.number().required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const cartId = req.body.playerId;
    const cost = req.body.cost;
    const id = req.body.id;
    const updatedCartData = {
      playerId,
      cost,
    };

    const existingCart = await prisma.player.findUnique({
      where: { id: id }, // Check if a profile exists with the user ID
    });

    if (existingCart) {
      // console.log(1);
      const updatedCart = await prisma.profile.update({
        where: { id: id }, // Update the existing profile with the user ID
        data: updatedCartData, // Update specific fields
      });
      res.status(201).json(updatedCart);
    } else {
      res.status(400).json({ error: "user not found" });
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};

const getMineAll = async (req, res) => {
  try {
    const userId = req.userData.id;
    const myCarts = await prisma.cart.findMany({
      where: {
        userId: userId,
      },
      orderBy :{
        id : 'desc'
      }
    });
    res.status(200).json(myCarts);
  } catch (error) {
    res.status(500).json({ error });
  }
};
const fs = require('fs');
const playerSE = require("../code/new/players/playersSE.json")

const register = async (req, res) => {
  const schema = {
    serial: Joi.string().required(),
  };
  const validateResult = Joi.object(schema).validate(req.body);
  if (validateResult.error) res.status(404).send(validateResult.error.message);
  else {
    const userId = req.userData.id;
    const serial = req.body.serial;

    // const sina = await prisma.cart.create({ 
    //   data: { playerId : 1001, serial: serial, cost : 0, isDollar: 0, HMDollar: 0 },
    // })
    // console.log(sina)

    if (serial.includes("@")) {
      const serr = playerSE.filter((x) => (x.hash.toLowerCase() === serial.slice(-4).toLowerCase()))
      if (serr) {
      let findserial = null;  
      let path = null;
      let serfind =null;
      for(const ser of serr){
           serfind = ser;
           //const seriyal = require(`../code/new/serialsToPrint/${serr.PlayerId}-${serr.hash}`)
            path = path1.resolve(__dirname, `../code/new/serialsToPrint/${serfind.PlayerId}-${serfind.hash}.json`)
            const seriyal = JSON.parse(fs.readFileSync(path, 'utf8')); // خواندن مستقیم فایل بدون کش
            findserial = seriyal.find((x) => x.serial.toLowerCase() == serial.toLowerCase())
            if (findserial) break;
        }
        if (findserial && !findserial.userId) {
          console.log("update and insert")

          const sina = await prisma.cart.create({
            data: { userId: userId, playerId: serfind.PlayerId, serial: serial, cost: 0, isDollar: findserial.isDollor, HMDollar: findserial.HMDollar },
          })



          const getedPlayer = await prisma.player.findUnique({
            where: { id: serfind.PlayerId },
          });

          console.log("getedPlayer" , getedPlayer)

          if (sina) {

            fs.readFile(path, 'utf8', (err, data) => {
              if (err) {
                console.error('خطا در خواندن فایل:', err);
                return;
              }

              // تبدیل داده‌های JSON به آرایه
              let jsonArray = JSON.parse(data);

              // پیدا کردن شیء و به‌روزرسانی userId
              const item = jsonArray.find(obj => obj.serial.toLowerCase() === serial.toLowerCase());
              item.userId = userId;
              // ذخیره آرایه به فایل JSON
              fs.writeFile(path, JSON.stringify(jsonArray, null, 2), 'utf8', async (err) => {
                if (err) {
                  console.error('خطا در ذخیره فایل:', err);
                } else {
                  console.log(serfind);
                  const playerid2 = serfind.PlayerId
                  const cost = 0
                  const isDollar = serfind.isDollar
                  const HMDollar = serfind.HMDollar
                  const dollarCart = {
                    isDollar: findserial.isDollor,
                    HMDollar: findserial.HMDollar
                  }

                  if (findserial.isDollor) {
                    const add = await prisma.exchange.create({
                      data: { userId: userId, serial: serial, payment: 0, HMDollar: findserial.HMDollar },
                    })

                    if(add){
                      res.status(200).json({ cart: sina, player: getedPlayer, dollarCart: dollarCart })
                    }

                  } else {
                    res.status(200).json({ cart: sina, player: getedPlayer, dollarCart: dollarCart });
                  }


                }
              });
            });
          }
          // fs.readFile(path, 'utf8', (err, data) => {
          //   if (err) {
          //     console.error('خطا در خواندن فایل:', err);
          //     return;
          //   }

          //   // تبدیل داده‌های JSON به آرایه
          //   let jsonArray = JSON.parse(data);

          //   // پیدا کردن شیء و به‌روزرسانی userId
          //   const item = jsonArray.find(obj => obj.serial === serial);
          //   if (item) {
          //     console.log("item.userId", item.userId)

          //     if (!item.userId) {
          //       item.userId = userId;
          //       // ذخیره آرایه به فایل JSON
          //       fs.writeFile(path, JSON.stringify(jsonArray, null, 2), 'utf8', async (err) => {
          //         if (err) {
          //           console.error('خطا در ذخیره فایل:', err);
          //         } else {
          //           console.log(serr);
          //           const playerid2 = serr.PlayerId
          //           const cost = 0
          //           const isDollar = serr.isDollar
          //           const HMDollar = serr.HMDollar
          //           const sina = await prisma.cart.create({ 
          //             data: { playerId : 1001, serial: "2222222222", cost : 0, isDollar: 0, HMDollar: 0 },
          //           }).then(res.status(200).json({ cart: "updatedCart", player: "getedPlayer", dollarCart: "dollarCart" }));


          //           // await cartModel.insertOldCode("sssss" , 1001).then((BB) => (console.log("BB"))).then(res.status(200).json({ cart: "updatedCart", player: "getedPlayer", dollarCart: "dollarCart" }))
          //         }
          //       }); 
          //     }else{ 
          //       res.status(400).send('سریال قبلا استفاده شده');
          //     }

          //   } else {
          //     console.log('سریال قبلا استفاده شده');
          //   }
          // });

        } else if (findserial && findserial.userId) {
          res.status(400).send('سریال قبلا استفاده شده');
        } else {
          res.status(400).send("سریال پیدا نشد");
        }
      } else {
        res.status(400).send("سریال پیدا نشد");
      }

    } else {
      const existingCart = await prisma.cart.findFirst({
        where: { serial: serial }, // Check if a profile exists with the user ID
      });
      if (existingCart) {
        // console.log(1);
        if (existingCart.userId) {
          res.status(400).send("سریال قبلا استفاده شده است");
          return;
        }
        const updatedCart = await prisma.cart.update({
          where: { id: existingCart.id }, // Update the existing profile with the user ID
          data: { userId }, // Update specific fields
        });
        const getedPlayer = await prisma.player.findUnique({
          where: { id: updatedCart.playerId },
        });

        const dollarCart = {
          isDollar: existingCart.isDollar,
          HMDollar: existingCart.HMDollar
        }

        if (existingCart.isDollar) {
          await prisma.exchange.create({
            data: { userId: userId, serial: serial, payment: 0, HMDollar: existingCart.HMDollar },
          }).then(res.status(200).json({ cart: updatedCart, player: getedPlayer, dollarCart: dollarCart }))
          // console.log({ cart: updatedCart, player: getedPlayer, dollarCart: dollarCart })
        } else {
          res.status(200).json({ cart: updatedCart, player: getedPlayer, dollarCart: dollarCart })
          // console.log("isnotdollor")
        }


      } else {
        res.status(400).send("سریال پیدا نشد");
      }
    }
  }
};

const getDollarCart = async (req, res) => {
  const userId = req.userData.id;
  const allDollorCart = await prisma.exchange.findMany({
    where: { userId: userId },
  });
  res.status(200).json(allDollorCart);
};

const getAllDollarCart = async (req, res) => {
  const allDollorCart = await prisma.exchange.findMany();
  res.status(200).json(allDollorCart);
};

const list = async (req, res) => {
  usersModel.getAllUser().then((result) => res.send(result));
};

const sell = async (req, res) => {
  usersModel.getUserById(req.userData.id).then((result) => res.send(result));
};

function generateHash(input) {
  return crypto.createHash("sha256").update(input).digest("hex").slice(0, 8); // Get the first 10 characters
}

module.exports = {
  create,
  getAll,
  read,
  update,
  _delete,
  oldCode,
  getMineAll,
  register,
  list,
  sell,
  dollorCart,
  getDollarCart,
  getAllDollarCart
};
