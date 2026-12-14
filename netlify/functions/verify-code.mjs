import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";

const MAX_DEVICES = 5;
const VALID_HASHES = new Set(["c22253f7f8341977","b254f87a91d1b09f","7f9f9871986f12bc","8e0be75b04bdb188","217955e429f831fe","31d12ea634c02484","895c1deef9d735a6","6d211c663450e80d","a95bde41507e9e86","5ae47c02abcc64a1","019de29530c99ab3","b15653583f3301b9","a61a1ab75e3e61be","ae72a21dbe451d5a","9a2323b08cf39795","5d5003c93ef2e0a8","f3d18189096675f1","f00a1aea48ec7ddb","7b0454edf32de8fc","648bf5ffb91a5e5f","f36ea126ae22ed1f","943c5eaaf9b68811","6a7a1156a0f82bd5","121992f73ef02fef","8ce92102d0dc891a","1d6f6145de8ac16a","fa35c95560cbc309","d0163fbd5b58a823","9d84805e58c5eb30","3c670a7d778737d3","85de73effb3749e9","e2b34fe1ce4b901a","b2ad41c3a945a79b","fc0d8e344e8e0bb9","4bbcf1073043ff48","622acbf3f653fee9","b0f969c2a0674141","3bb750fac4b2c570","066a4ff61b378c30","e5d4f085b4066a5a","941b69930f1433d4","a45106cc6a7212cb","e87eec937df4db34","0ef8610680fef13c","5cb4186eed43135e","a0640fbb7d016cce","7a1f5c48025fd2a6","ff1394feee04f1f1","dcbb2841f1db3c06","bfbdd30a33ef73cb","bacb4f7c484e7671","496b16fe9c534dd6","f0c1ad2bc4683c94","68c070d362a54dfe","51923f9100dc90bf","7d99ad3e5b171882","bfa9717f3cecd896","4514041fb26e730d","78e9d50c5c734d81","6da8a03285afefc5","07034a4f1caae527","238b886706f677f2","0f37a406c388e1e8","f59c523dd432a2fb","8f358032763282a1","ae56deb1f9249b85","c89f081a2520b0f4","ff0a1788b7df0e46","a0b2223128dd00b0","741244d0a24a6f98","4f6769deaeb409dc","98620d77f60abf32","776fe41ab8dc64ab","dcc5136bc1cf2518","cfb611c33a732dea","625168ecb9b6e58d","0d3dd4c6f8b89554","65c184e68487fcbe","fa1488bd681f5092","7559d34bf53856e9","a4afb399ceeb35b6","acc6c7a78e1d04a2","33424da05cd352e0","480cef5d3ec4abeb","54b34b9502eddba4","6d524189cd0f2608","07e9c84928e3b870","305ea23b6671873e","82d39cb5b2bef3be","b4a4273ca98479e1","65f14baac96ba3bf","e67667828157f0be","a68aa6f0dadee307","3d4d5d3ca7611a85","d6163eeeea4d359f","d841c55a71707a78","dd6829f8e32eb3a7","85da526092e421c8","35cde726f05ef40a","3da908db3f091931","c7ad6b3b792237b0","495cb229406371a3","1d3a699f45a24720","b00dbdda51ba9a6a","85963e9f7975bba9","e87f63209e15a4b4","37e207e3d764b329","6a9f3abccc276a21","95887472358a247d","f3570aa819cd900f","ef2305eec1b4388f","888560ba87b55e97","1f86547fdae43ace","970abb3969919491","7d90329f301fd009","39e0073d829b131a","12dd971dce5a46ff","d6b7ae85e63ce8c6","eeefb78ff87136cb","75272d5ccf36b4d7","649bf2d40a5e78e1","345aaf8d8bcb336f","7896e84f457d86f9","8938b8a2387aa253","8a1e31faa85ad6f5","cac6f294fbb62862","b94b5bc818e93c8f","6a04588787b4dde8","aba61ab0e54a00be","f6e3976501160b18","b143daf4f61cc11a","89f7e0539a00d7a0","a37a518ce56bddbb","5f19fcf13930ec52","274ffe3284df06f2","04db1ddfe6dc9117","025a26a6bca292d1","a9032a33a5374051","1487b600f6b9eda7","7131f363599213c4","20b67b53e64321c8","2bda91b5a85612e0","0b1c1ef8d878b962","2c2d17d4dc047e63","a3c7df8674267395","c54e5f5c9ba40d50","b29b977f5d5be4cf","9522ef32fcf2241b","86a2fb2608ece64a","7422d8f67f7dee56","3ea14dd2819e9531","33aaf09754b4729a","2706b6add1d8f394","8a3c6e10bc911900","a0233aecd64f3a07","cdac1c8662f7bc92","e1dd91f4a30d8b5d","386a17c6a20f3f14","579b8269700bb2d2","7d0d3673912bff13","66fa7912f4180ed1","4580420dbfd0322e","0ac845b9c91bb011","51679218db0774c9","dfcde8071fe34e22","a37875777e425921","1c2036d5f394ad36","68e83d5f1d7af883","2ca29e1e42ea5fba","51b32581dc60aa64","53d1c1fe2dfbce9f","0b3608e57b6223e1","04f1da2d7cb11355","5baaf9d6798ab88d","d0bbd9056aac514e","650accf6c3fc3cf8","35aba0b9f3b59d88","0564a5a97db658bc","3f8386efda440823","b729acf7c44fef96","ed478815d95d4ad3","9882046dcf4d6d94","891332a3bd528f7e","fd89438757841ccb","be4ea184f7397173","9f9d1348f7e39922","83bd0c68fe5c6149","207d2cbb9ba35099","02a74e91df7c5826","103c46d8535f9b31","8fff3fa51d8bf81a","165044225074b01c","c82a6ac4cf92ea4c","2eb802898802040a","04907d42d446c85b","0b58380f33c4ab67","cae93cc700873ebd","59df1304d66a396d","4bc7a22ea67bd8f7","750ada7bb0fbdef9"]);

function hashCode(code) {
  return crypto.createHash("sha256").update("lovebc_salt_2027:" + code).digest("hex").slice(0, 16);
}

export default async (req) => {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ ok: false, message: "Method not allowed" }), { status: 405, headers });
  }

  try {
    const body = await req.json();
    const code = String(body.code || "").trim().toUpperCase();
    const deviceId = String(body.deviceId || "").trim();
    const codeHash = hashCode(code);

    if (!code || !VALID_HASHES.has(codeHash)) {
      return new Response(JSON.stringify({ ok: false, message: "卡密无效，请检查是否输入正确或联系卖家" }), { status: 200, headers });
    }
    if (!deviceId || deviceId.length < 8) {
      return new Response(JSON.stringify({ ok: false, message: "设备标识异常，请刷新页面重试" }), { status: 200, headers });
    }

    const store = getStore("lovebc-code-bindings");
    const existingRaw = await store.get(codeHash, { type: "json" });
    const devices = Array.isArray(existingRaw?.devices) ? existingRaw.devices : [];

    if (devices.includes(deviceId)) {
      return new Response(JSON.stringify({
        ok: true,
        used: devices.length,
        max: MAX_DEVICES,
        message: `欢迎回来！当前卡密已绑定 ${devices.length} / ${MAX_DEVICES} 台设备`
      }), { status: 200, headers });
    }

    if (devices.length >= MAX_DEVICES) {
      return new Response(JSON.stringify({
        ok: false,
        used: devices.length,
        max: MAX_DEVICES,
        message: `该卡密已达到最大设备绑定上限（${MAX_DEVICES}台），无法继续在新设备激活，请联系卖家核实`
      }), { status: 200, headers });
    }

    devices.push(deviceId);
    await store.setJSON(codeHash, {
      devices,
      updatedAt: new Date().toISOString()
    });

    return new Response(JSON.stringify({
      ok: true,
      used: devices.length,
      max: MAX_DEVICES,
      message: `解锁成功！当前卡密已绑定 ${devices.length} / ${MAX_DEVICES} 台设备`
    }), { status: 200, headers });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, message: "云端校验服务暂时繁忙，请稍后再试" }), { status: 500, headers });
  }
};
