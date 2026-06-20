//prisma migrate dev or prisma db push
const Joi = require("joi");
const bcrypt = require("bcryptjs");
require("dotenv").config();
const jwt = require("jsonwebtoken");

//prisma
const { PrismaClient } = require("@prisma/client");
const userModel = require("../../models/userModel");
const { default: axios } = require("axios");
const prisma = new PrismaClient();
//

const register = async (req, res) => {
  const schema = {
    phone: Joi.string().length(10).required(),
    refCode: Joi.string().allow(null).allow('').optional()
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const phone = req.body.phone;
    const existUser = await prisma.user.findUnique({
      where: { phone: phone },
    });
    console.log(11, existUser);
    if (existUser) {
      const code = "" + Math.floor(Math.random() * 90000 + 10000);
      console.log(12, code);
      const newUser = await prisma.user.update({
        where: { id: existUser.id },
        data: { code },
      });
      console.log("code sms", newUser);
      // send the code as sms
      const username = '9124139145';
      const password = 'EPG6$';
      
      const to = phone;
      const from = '50002710039145';
      const text = `سلام دوست من به بازی توپچی خوش اومدی کد ورود شما : ${code}`;

      axios.get(`https://api.payamak-panel.com/post/Send.asmx/SendByBaseNumber2?username=${username}&password=${password}&text=${code}&to=${phone}&bodyId=245765`,
      )
        .then((response) => {
          res.status(200).json(newUser);
        })
        .catch((err) => {
          res.status(400).send("خطایی رخ داد");
        })


    } else {



      if (req.body.refCode) {
        const refedUser = await prisma.user.findUnique({
          where: { refCode: req.body.refCode },
        });
        if (refedUser) {
          await prisma.user.update({
            where: { refCode: refedUser.refCode },
            data: { refedNum: refedUser.refedNum + 1 },
          });
        } else {
          // res.status(400).send()
          res.status(500).json("شماره معرف اشتباه است");
          return
        }

        console.log("refedUser", refedUser)
      }

      const code = "" + Math.floor(Math.random() * 90000 + 10000);
      const refCode = "" + Math.floor(Math.random() * 999999);
      console.log("dcsdcsdcsdc", { phone, code });
      const newUser = await prisma.user.create({
        data: { phone, code, refCode: refCode, refedNum: 0 },
      });
      const newCarts = await createRewartdCard(newUser.id);
      const newProfile = await prisma.profile.create({
        data: {
          userId: newUser.id,
          birthdate: new Date(),
          logoUrl: JSON.stringify({
            icon: 0,
            shape: 0,
            color1: "#fff",
            color2: "#fff",
          }),
          team: `Toopchi-${newUser.id}`,
          balance: 250,
        },
      });

      // send the code as sms
      const username = '9124139145';
      const password = 'EPG6$';
      
      const to = phone;
      const from = '50002710039145';
      const text = `سلام دوست من به بازی توپچی خوش اومدی کد ورود شما : ${code}`;

      axios.get(`https://api.payamak-panel.com/post/Send.asmx/SendByBaseNumber2?username=${username}&password=${password}&text=${code}&to=${phone}&bodyId=245765`,
      )
        .then((response) => {
          res.status(201).json({ ...newUser, newCart: newCarts });
        })
        .catch((err) => {
          res.status(400).send("خطایی رخ داد");
        })

    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error });
  }
};

const getUserById = async (req, res) => {

  const id = parseInt(req.params.id)

  console.log(id)

  const user = await prisma.user.findUnique({
    where: { id: id },
  });
  const profile = await prisma.profile.findUnique({
    where: { userId : id },
  });

  if(user && profile){
    res.status(201).json({ user: user , profile: profile });
  }else{
    res.status(400).json("خطایی رخ داد");
  }
}

const authRef = async (req, res) => {
  const schema = {
    phone: Joi.string().length(10).required(),
    invitedRef: Joi.string().length(10).required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const phone = req.body.phone;
    const existUser = await prisma.user.findUnique({
      where: { phone: phone },
    });
    console.log(11, existUser);
    if (existUser) {
      res.status(400).send("شما قبلا در بازی ثبت نام کرده اید");
    } else {
      // const code = "" + Math.floor(Math.random() * 90000 + 10000);
      // const refCode = "" + Math.floor(Math.random() * 9000000000 + phone);
      // const newUser = await prisma.user.create({
      //   data: { phone, code, refCode: refCode , refedNum : 0 },
      // });

      // // const newUser = userModel.updateRefCode(await bcrypt.hash(phone , 10)).then()

      // const username = '9124139145';
      // const password = 'EPG6$';
      // const api = new MelipayamakApi(username, password);
      // const sms = api.sms();
      // const to = phone;
      // const from = '50002710039145';
      // const text = `سلام رفیق خیلی خوشحالم که عوض خانواده توپچی شدی. همین الان بازی توپچی رو نصب کن تا بتونی کلکسیون فوتبالی خودتو بسازی و با دوستات رقابت کنی.با این لینک بازی رو دانلود کن تا تو قرعه کشی ماهانه توپچی برنده جایزه بشی. {0}`;


      // const existUser = await prisma.user.findUnique({
      //   where: { refCode: req.body.invitedRef },
      // });

      // await prisma.user.update({
      //   where: { refCode: req.body.invitedRef },
      //   data: { refedNum: existUser.refedNum+1 },
      // });


      // sms.send(to, from, text).then(result => {
      //   res.status(201).json({ ...newUser, newCart: newCarts });
      // }).catch(err => {
      //   res.status(400).send("خطایی رخ داد");
      // })



    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error });
  }
};

const createRewartdCard = async (userId) => {
  const players = await prisma.player.findMany({
    where: {
      type: "COMMON",
      session: {
        in: ['2025-26', '2025/26'],
      },
      control: {
        gt: 0,
      },
    },
  });
  const newList = getRandomPlayerIds(players);
  // const newList = [1, 2, 3, 322, 5, 6, 182, 8, 9, 10, 310, 12, 13, 14, 15];
  const carts = [];
  for (const element of newList) {
    const newCardData = {
      userId: userId,
      serial: "JustReward",
      playerId: element,
      cost: 0,
      isDollar: 0,
      HMDollar: 0
    };
    const newCart = await prisma.cart.create({ data: newCardData });
    const newPlayer = players.find(player1 => player1.id === element);
    const newCart2 = { ...newCart, imgUrl: newPlayer.imgUrl };
    carts.push(newCart2);
  }
  return carts;
}

function getRandomPlayerIds(players) {
  const grouped = {
    GOALKEEPER: [],
    DEFENDER: [],
    MIDFIELDER: [],
    FORWARD: [],
  };

  for (const commonPlayer of players) {
    const pos = commonPlayer.position?.toUpperCase();
    if (grouped[pos]) {
      grouped[pos].push(commonPlayer);
    }
  }
  const result = [
    getRandomItems(grouped.GOALKEEPER, 1),
    getRandomItems(grouped.DEFENDER, 5),
    getRandomItems(grouped.MIDFIELDER, 5),
    getRandomItems(grouped.FORWARD, 4),
  ];
  return result.flat().map(player => player.id);
}

function getRandomItems(list, count) {
  const shuffled = [...list];
  let i = list.length;
  const min = i - count;

  while (i-- > min) {
    const index = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[index]] = [shuffled[index], shuffled[i]];
  }

  return shuffled.slice(min);
}

const active = async (req, res) => {
  const schema = {
    code: Joi.string().length(5).required(),
    phone: Joi.string().length(10).required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }

    const phone = req.body.phone;
    const code = req.body.code;

    const getUserByPhone = await prisma.user.findUnique({
      where: { phone: phone },
      include: {
        profile: true,
        cart: true,
        userReward: true,
        userFormation: true,
      },
    });

    console.log("active 1", getUserByPhone.cart.lenght);
    if (!getUserByPhone) res.status(404).send("کاربر قبلا ثبت نام نکرده است");
    else {
      if (getUserByPhone.code == code) {
        delete getUserByPhone.code;
        await prisma.user.update({
          where: { id: getUserByPhone.id },
          data: { code: "-xxx" },
        });
        res.status(200).json({
          token: jwt.sign({ id: getUserByPhone.id }, process.env.SECRET_KEY),
          user: getUserByPhone,
        });
      } else {
        res.status(400).json({ erro: true, message: "Wrong Code!" });
      }
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};

const updateProfile = async (req, res) => {
  const schema = {
    birthdate: Joi.string().required(),
    logoUrl: Joi.string().required(),
    team: Joi.string().required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }
    console.log("sss");
    const userId = req.userData.id; /// need auth
    const birthdate = req.body.birthdate;
    const logoUrl = req.body.logoUrl;
    const team = req.body.team;
    const updatedProfileData = {
      birthdate: birthdate,
      logoUrl: logoUrl,
      team: team,
    };

    const existingProfile = await prisma.profile.findUnique({
      where: { userId }, // Check if a profile exists with the user ID
    });

    if (existingProfile) {
      console.log(1);
      const updatedProfile = await prisma.profile.update({
        where: { id: existingProfile.id }, // Update the existing profile with the user ID
        data: updatedProfileData, // Update specific fields
      });
      res.status(201).json(updatedProfile);
    } else {
      console.log({
        userId: userId,
        birthdate: birthdate,
        logoUrl: logoUrl,
        team: team,
      });
      const newProfile = await prisma.profile.create({
        data: {
          userId: userId,
          birthdate: new Date(birthdate),
          logoUrl: logoUrl,
          team: team,
        },
      });
      res.status(200).json(newProfile);
    }

    // const updatedProfile = await prisma.profile.upsert({
    //   where: { userId: userId }, // Update/Create based on user ID
    //   update: { data: updatedProfileData }, // Update data if profile exists
    //   create: {
    //     data: {
    //       userId: userId,
    //       birthDate: birthDate,
    //       logoUrl: logoUrl,
    //       team: team,
    //       balance: 0,
    //     },
    //   }, // Create new if not found
    // });
    // res.status(200).json(updatedProfile);
  } catch (error) {
    res.status(500).json({ error });
  }
};

const addFriend = async (req, res) => {
  const schema = {
    friendId: Joi.number().required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }
    const userId = req.userData.id; /// need auth
    const friendId = req.body.friendId;

    const existingProfile = await prisma.profile.findUnique({
      where: { userId }, // Check if a profile exists with the user ID
    });

    if (existingProfile) {
      const friends = [...existingProfile.friends, friendId];
      const updatedProfileData = {
        friends: friends,
      };
      console.log(1);
      const updatedProfile = await prisma.profile.update({
        where: { id: existingProfile.id }, // Update the existing profile with the user ID
        data: updatedProfileData, // Update specific fields
      });
      res.status(201).json(updatedProfile);
    } else {
      res.status(400).json({ message: "Must update profile " });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: JSON.stringify(error) });
  }
};

const removeFriend = async (req, res) => {
  const schema = {
    friendId: Joi.number().required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  try {
    if (validateResult.error) {
      res.status(404).send(validateResult.error.message);
      return;
    }
    const userId = req.userData.id; /// need auth
    const friendId = req.body.friendId;

    const existingProfile = await prisma.profile.findUnique({
      where: { userId }, // Check if a profile exists with the user ID
    });

    if (existingProfile) {
      const friends = existingProfile.friends.filter(item !== friendId);
      const updatedProfileData = {
        friends: friends,
      };
      console.log(1);
      const updatedProfile = await prisma.profile.update({
        where: { id: existingProfile.id }, // Update the existing profile with the user ID
        data: updatedProfileData, // Update specific fields
      });
      res.status(201).json(updatedProfile);
    } else {
      res.status(400).json({ message: "Must update profile " });
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};

const getFriends = async (req, res) => {
  try {
    const userId = req.userData.id; /// need auth

    const existingProfile = await prisma.profile.findUnique({
      where: { userId }, // Check if a profile exists with the user ID
    });

    if (existingProfile) {
      const friends = existingProfile.friends;

      const friendList = await prisma.profile.findMany({
        where: { id: { in: friends } }, // Update the existing profile with the user ID
      });
      res.status(201).json(friendList);
    } else {
      res.status(400).json({ message: "Must update profile " });
    }
  } catch (error) {
    res.status(500).json({ error });
  }
};

// ارسال ایمیل با nodemailer
let nodemailer;
try {
  nodemailer = require("nodemailer");
} catch (e) {
  console.warn("nodemailer نصب نیست - کد فقط در console نشون داده میشه");
}

const sendCodeEmail = async (email, code) => {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!nodemailer || !emailUser || emailUser === "your_email@gmail.com" || !emailPass || emailPass === "your_app_password") {
    console.log(`\n📧 [DEV MODE] کد تأیید برای ${email}: ${code}\n`);
    return;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });

  try {
    await transporter.sendMail({
      from: `"توپچی" <${emailUser}>`,
      to: email,
      subject: "کد ورود به توپچی",
      html: `
        <div dir="rtl" style="font-family: Arial; text-align: right; padding: 20px;">
          <h2 style="color: #16a34a;">سلام دوست من 👋</h2>
          <p>کد ورود شما به بازی توپچی:</p>
          <h1 style="color: #16a34a; letter-spacing: 8px; font-size: 36px;">${code}</h1>
          <p style="color: #666;">این کد ۵ دقیقه اعتبار دارد.</p>
          <hr/>
          <p style="font-size: 12px; color: #999;">اگر شما این درخواست را نداده‌اید، این ایمیل را نادیده بگیرید.</p>
        </div>
      `,
    });
  } catch (err) {
    console.error("sendMail error:", err.message);
    throw new Error("ارسال ایمیل با خطا مواجه شد");
  }
};

// ثبت نام / ورود با ایمیل (ایمیل در فیلد phone ذخیره می‌شه)
const registerByEmail = async (req, res) => {
  const schema = {
    email: Joi.string().email().required(),
    refCode: Joi.string().allow(null).allow("").optional(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  if (validateResult.error) {
    return res.status(404).send(validateResult.error.message);
  }

  try {
    const email = req.body.email.toLowerCase().trim();
    const code = "" + Math.floor(Math.random() * 90000 + 10000);

    const existUser = await prisma.user.findUnique({ where: { phone: email } });

    if (existUser) {
      await prisma.user.update({
        where: { id: existUser.id },
        data: { code },
      });

      try {
        await sendCodeEmail(email, code);
      } catch (emailErr) {
        console.log("email send error:", emailErr);
        return res.status(500).send("خطا در ارسال ایمیل. لطفاً دوباره تلاش کنید");
      }
      return res.status(200).json({ message: "کد ارسال شد", existUser: true });
    }

    // کاربر جدید
    if (req.body.refCode) {
      const refedUser = await prisma.user.findUnique({
        where: { refCode: req.body.refCode },
      });
      if (!refedUser) {
        return res.status(500).json("کد معرف اشتباه است");
      }
      await prisma.user.update({
        where: { refCode: refedUser.refCode },
        data: { refedNum: refedUser.refedNum + 1 },
      });
    }

    const refCode = "" + Math.floor(Math.random() * 999999);
    const newUser = await prisma.user.create({
      data: { phone: email, code, refCode, refedNum: 0 },
    });

    const newCarts = await createRewartdCard(newUser.id);

    await prisma.profile.create({
      data: {
        userId: newUser.id,
        birthdate: new Date(),
        logoUrl: JSON.stringify({ icon: 0, shape: 0, color1: "#fff", color2: "#fff" }),
        team: `Toopchi-${newUser.id}`,
        balance: 250,
      },
    });

    await sendCodeEmail(email, code);
    return res.status(201).json({ ...newUser, newCart: newCarts });

  } catch (error) {
    console.log("registerByEmail error:", error);
    if (error?.message?.includes("Invalid login") || error?.message?.includes("BadCredentials")) {
      return res.status(500).send("خطا در ارسال ایمیل. لطفاً دوباره تلاش کنید");
    }
    res.status(500).send(error?.message || "خطایی رخ داد");
  }
};

// تأیید کد برای ایمیل
const activeByEmail = async (req, res) => {
  const schema = {
    code: Joi.string().length(5).required(),
    email: Joi.string().email().required(),
  };

  const validateResult = Joi.object(schema).validate(req.body);
  if (validateResult.error) {
    return res.status(404).send(validateResult.error.message);
  }

  try {
    const email = req.body.email.toLowerCase().trim();
    const code = req.body.code;

    const user = await prisma.user.findUnique({
      where: { phone: email },
      include: {
        profile: true,
        cart: true,
        userReward: true,
        userFormation: true,
      },
    });

    if (!user) return res.status(404).send("کاربر یافت نشد");

    if (user.code !== code) {
      return res.status(400).json({ error: true, message: "کد اشتباه است" });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { code: "-xxx" },
    });

    delete user.code;
    return res.status(200).json({
      token: jwt.sign({ id: user.id }, process.env.SECRET_KEY),
      user,
    });

  } catch (error) {
    res.status(500).json({ error });
  }
};


module.exports = {
  register,
  active,
  registerByEmail,
  activeByEmail,
  updateProfile,
  addFriend,
  removeFriend,
  getFriends,
  authRef,
  getUserById
};
