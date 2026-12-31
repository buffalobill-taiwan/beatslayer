// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'C7_3_8_4',
    hashes: [
      '0ce6ec58600c267d96f279a088e9b2cd0fe0a2f1e0e92001ac686832f54d4de3',
      'b7fd073d60a047936447fa9f388426063ba518f8d10c00e377ccee5077ec49b2',
      'c6bfb0cdb32fcda73ddb606d53ba5a32046c014e48d7a7c5307ba06967f30255',
    ],
  },
  {
    code: 'W6_2_3_8',
    hashes: [
      'd73e0751b549b3c380db43c1865ecc8b101744bdedb480e55e0899fcff89df93',
      'fed39e7482347046de42d6aa11900d1766cdf82c20948fe9e1d65ea7cc82741e',
    ],
  },
  {
    code: 'W6_5',
    hashes: [
      'bb5343c06955118bcdae9109f2b7d8a45a9b305c1ae85925132d93432c9528a8',
      '93e88571253e9704423705b6aefbfa897cdf74234dfe31170f98fb8052b883bd',
      'e6ed70cc6b5da268b440e04967a9183523af1e8e9493695a98dd6931347838a8',
    ],
  },
  {
    code: 'W7_5_2_4',
    hashes: [
      'd737228a61edbab7085598e901051f0a2360e22a96dffa71e1e2338557a9ee47',
      '89bf729176647ba2a11c88cf059c12e3fa66d5d271a689c84121d2ccc0887ab0',
      '5ca38b8ba9896b38edbf066617a047b3e1446ec3eb7a378f1bf8613fbeb9d947',
    ],
  },
  {
    code: 'W7_8',
    hashes: [
      '3976ba6f042a760d81e2be92a17372afde4c570c5a1a520e9133461e02332689',
      'c54f3fcdddb23de42db523d8a01700d26080ba07220f025236ee2505e08ba23d',
      'efa9a48715d328780bea0a446964e61625f2942e59a5021edf63d351e5f798ec',
      '9b66c2060d549d2bb6fbdd123e28f624e62cd725ec3d6af2aca7efdf056d8ed6',
    ],
  },
  {
    code: 'W8_6_4',
    hashes: [
      '63000807cf3e1ce4fd91eea942eb2d6cb9c9e629a5d88f7e4c05ea6d815e601a',
      'a749b48da3fc365a730dcdc7327149d73fd7d07e48307da2e1e5f077b0c2168c',
      '36ddba05154f7b68181552810e56227a775497e6a01847ce68fc70ab69d39b9d',
    ],
  },
  {
    code: 'W7_7_2_5',
    hashes: [
      '6e440a42ab24b68531f5272b79ff0a7cc4f69e879897727be6f5b3b93a8b7eb2',
      '58bceed180141deab606b83b239ecd86b50b5dc024b5f5b0678d780d76d77e32',
      '8936346fb3c2b9e26b0429707effa6cb2ed4c16c335d7eb678b0e4a23af0d9e2',
    ],
  },
  {
    code: 'W8_2_3_9',
    hashes: [
      '0f04e02ff9c555767ff8978b70f02a11e461b2419c16a113644c756c470e018f',
      '8243d83d2874fb7179aa1434e97971a32a5b0a05027d28900099c28b51e557f3',
      'd072a36af4dac88834a8ce9f992cdf0df60363fc2e34bf2853c5c9e437a95c4f',
    ],
  },
  {
    code: 'W7_9',
    hashes: [
      'd5e9575b7f699e998288b2ec646ac349a87fb5647d5710a1c98dc911fd9d35b3',
      '7dba73869a483599f3c2ce58d5836aa9d8ab4bdb08477ceb18ef683e8d09c2fd',
      '3e94eadbca33a3041584d76763ed785ff2ba7a2cd6b2ed65599f897646329a80',
      '264fa010a31e0fcc2b900f92af681c22cc273eaa3b70884454082052b85028c5',
    ],
  },
  {
    code: 'W9_8',
    hashes: [
      'd6478435cc0787f543c4cba5a3abba9bc294ecdb1630b821e6e9e579f1839175',
      '439b88e9a30e9ff71cdea98b5077181631fae2803c147f73e6e5cf357a356eb5',
      '53cb5a3e9ca64d760cac813eea26d82bb7b348c76d620fbe46ff84f63d0239e7',
    ],
  },
  {
    code: 'W10_2_3_5',
    hashes: [
      '37c95292cc34b78add728433490e601982b797dee6985e02aac664efa55fb088',
      'fdcfc96303ec6a16c2ef7863b06d1119f5be54768e4cbf87fec7ad5819f26e95',
      'dc06ccb817eb83a5e4738ef26d652f14b9be6f085d545f79d1f290d2e65b8dda',
    ],
  },
  {
    code: 'U8_6',
    hashes: [
      'a57712a775b5a07187ee39381f4b349acbdd4d6b6fc9e9e9ab2e9483075c8f14',
      '858886c01ac6d5f14ec60118eef77ab72a4714851a7fe88efa1ef63699047fa2',
      '9952eb70942e2e5b4b0acccc0ee603d37f3a280d21395242975af0578e3815ff',
      'a7382492d7fa74197cbc4e73019c5decec0bc46d5f3aef3a39eb51a0ee517458',
    ],
  },
  {
    code: 'U6_9',
    hashes: [
      'b176f997458907d302a401fa6d6ca41aea552d650905316b1f55cc04f6f2c771',
      'b543ee826dd80e3fd8a9c57e0319109669744b59ab7a8802fe8febe313dbce15',
      '827c16ac996c5b1ee382c560fdc27922753313c8f36d3ffecb4d800e2ca18dd4',
    ],
  },
  {
    code: 'B5_3_3_10',
    hashes: [
      'da1bde074d3922c11cbee598986ea3a2277fd01eb074f4c532d04c85132baf9f',
      '5c60e475b1e4e2fa3a700e5dbb5e777f3996557c486921299f4a6087999e4b9f',
    ],
  },
  {
    code: 'B7_8',
    hashes: [
      '656da0e2780c025aa719d3392ec47fdf20d9ebd2ef75fb6342ef9b53d6d16b41',
      '029726bcca28da487a9a8c4ce7453516a21a2e274d118fffb90a2b87ccd28649',
      '50550917b2ceb2b24404847e5b75f7dc771f0052853f473a08f7f1fab0d64750',
    ],
  },
  {
    code: 'B7_5_2_6',
    hashes: [
      '8974de9fc7133db91e502899cd63746de59aa582a04394535e3074bfedcfb7dd',
      'aff983b82fe4f7dbd8cc6e7d085708da197d9cec4361d223b9cc8943d8a35899',
      'c687c64e4f9c5142680e081f4d61976325239825e24dab1f4b00a41da748c17f',
    ],
  },
  {
    code: 'G5_8',
    hashes: [
      'a57288e1432d77204177e5774c3bb7d52bd2e113ebb130c41975d047f6d86095',
      '74f87917f3f0d538640d7afb72a45b452001e452294bef806a61d2fea6410f1f',
      '1245901d0425ec4f7fe495a0a47f02a5ee957241d1db03e3a97207b60c375f32',
    ],
  },
  {
    code: 'G6_4_7',
    hashes: [
      '533f73224f94eeea0fa7378e683563586b59f87161159653ae7a138b2669b759',
      'e80167e0ffb4392a595fc69e867ca08babad4b4d6eaba68d937b3208dd4a43df',
      'ecdc0eb559e0fb9aea78086f53986a1fac5ca2b4e9c418954ae063f6f4f1c7ff',
    ],
  },
  {
    code: 'G6_5',
    hashes: [
      '87fb29128b198424b5b0d788c3f040ce3ece369af3dd3d9a1396246d1715ea73',
      'b5a123f026f601f625b0a984764e85f0e88a1547b8e5707431b24cd0386e12a6',
      'aa6d0da87eb987c202c5551a7a4350ae8e2da8047cfee1ff9b6918489bcb917f',
    ],
  },
  {
    code: 'G7_4',
    hashes: [
      'a107f5082e43e4c3218b36dc38ff4654b147b16593ae017c8d7ad9b633d9f898',
      '2cceb0448dd01b702304f317461afbd2560eb66c1fad1ad988e49c1724a1983f',
      '0c48112df727afec88a3083f5e9cbabf6da11ef7d303b2c3c864a33f1838bc44',
    ],
  },
  {
    code: 'G8_3',
    hashes: [
      '53d1f6dfa14288bf872f1bb008bfae33a245105ef9fc24f796a1feaf3a1124ad',
      'f3320cfe6ffa3cfe427780cb220441bdafda01411f14d731dd8c41bc6d92382a',
      'a35a5a23102bd378ac7820b48dc1681705d3979e572cc701aadc618ff587b0e0',
    ],
  },
  {
    code: 'G8_6',
    hashes: [
      '0eaa3d4a026d73ac9d42bc0752a77cd2713d41588bf1b1a6ea606fa852ae220d',
      'def403ab9fa2335b40fce2d0f2a6bc8985d2cc2356798022bbf5263868734e24',
      'b6d91edeed7c783a7202a1c32acac13ffe12f385ed72defaaceb41e6484970da',
    ],
  },
  {
    code: 'G9_9',
    hashes: [
      'ccba93a1f2a548eee093a30edea05190efdc013721c70a5de5c434d1f6efdbfa',
      'c0c6a967bd956b6a5e8fc819f8f64125e9e9a6d4727e0ee258d49101153aae1c',
      '8ebc674c51927e11d90ea875fb3d6be3f0f36899fe4925e40cf208617808b6f3',
    ],
  },
  {
    code: 'G10',
    hashes: [
      '834f8fb7ec8aef8e3b711e38f1505065f9c3ba7e99dd1c61f640e36a8ccc9d66',
    ],
  },
  {
    code: 'G10_4',
    hashes: [
      '3aa8fe768d0611c82c26f77e6789e811480bcea3e93bf4437f32417f76e26859',
      '5e40529c06a4ca9d3c6c63e433761000757fd9a8d3e729aa44b3c7ea79945dfa',
      'caa8d0ddfb4a5a3e476375d9b7a68cf02e57e60c4837b604a594c5c00f48462d',
    ],
  },
  {
    code: 'G8_11',
    hashes: [
      '67fb051c07e485a54011de2426d533035f679305d38e0d0941f04bfff2d62450',
      '5689233fa489bcd47a5920dedc68599e0507426463cf52ac215d04a56a0bbe8b',
      'e861c1a5cfe4502f8a3b93fb843851b496d56d1609cb73f287fa9b08dddcafc6',
    ],
  },
  {
    code: 'G5_2_8',
    hashes: [
      '9d1fd9743de367cf12f216078ab7063e419d67effb668266d337aa6817ccd67a',
      '3d88c7d5aac4678efe77ca26e2099113440253e53d9b831f4bc2e0cc0a9c4d69',
      'b31e74328c45e1245efc52bf848083d99f5313f6c8a35f8f8769a99d017f34c9',
    ],
  },
  {
    code: 'G10_9_6',
    hashes: [
      'b660c7af86056e6a3082541a14043983bfb3fef55e088755fa69aebadf4fefdd',
      'd7caedf26f59f0f1cdd3194ebd6d51035bc865e20bbb242cbecaedefe20f3f7a',
      'd517d18b6158c74807f2aa2cb7aafe804e3f6a50978c8a3f2db0ef81297ad1cd',
    ],
  },
  {
    code: 'Z5_3_12',
    hashes: [
      '11c2ddde8d996c0e918fb003f32da1367211398880920623ce6c4020b556e2c8',
      '7f2fc0267e1cb61e6198419500bd09e283105900ae0f13193b90873287b8cbcd',
      '7b719d902c08b79e93dbb54cc473bae2b8c583f8fe8e459adaf612890fb554c2',
    ],
  },
  {
    code: 'Z5_6_7',
    hashes: [
      '7bd0a3e5ef429d0de5c51965c3c2804237a1d779a3277e71c00a0845a43b4840',
      'c92c279ce0e540aee897127e4681d4a60fc670680c54f965a490feeeff86c445',
      'c791087d9941d7f615da87a1681e89e13d815d0b5b441c0f27aa9bcdd210893c',
    ],
  },
  {
    code: 'Z5_11',
    hashes: [
      'bae633f6cf03fa23212eda9d83ea18ac60a4bf0c9a7e380d57b65459cf7bf22f',
      'aa681b3b7f663c640a8c6fdeac34a7cc98aa1be9f3cc8abbc3305cd305654e02',
      '5fcf8c01090e2b6b3dc4dabe3a060e8bd0568632e9bac24e2b2f5c64cfbe7111',
    ],
  },
  {
    code: 'Z6_3_4_8',
    hashes: [
      '63b5c16c9bd82949df8f06114810cd742a8525d258f52cc1f72a3767f0280d2b',
      'bfbea1346118d995032d79f8b6b490e4798a10114c51ec1f12728f5824ae12e6',
      '737ec3925f9438b64be13e777627272c719025cc09293bd572b688e8fb4b2a02',
    ],
  },
  {
    code: 'Z7_7_4_7',
    hashes: [
      '70e91fe2364f9b8000b0b112501a65b19d4ffba680beea18a9ad43822b13e015',
      'a87573e938718903caf81a96ac5c671a94a0807bad91483be34afc21479bce30',
      '2d7885e6db4285f01e09e8b295ee9b60f13057a630c0ee51e3cd04d1347a879c',
    ],
  },
  {
    code: 'Z7_8_5',
    hashes: [
      'cfe2af7b7d55d65fc6b6f62f7ee2589c17012346aff345667113e27969425834',
      '59ef12ae818cfe9baf2a31e6a360c98d06de914fb40010f4daa9218219032b14',
    ],
  },
  {
    code: 'Z8_12',
    hashes: [
      '1c00376edc5a80f0fa4744a1aac707522f37532e0fc40ab7dfc704bb414298d6',
      '533ae8358bc82139613b4ab2c96da7a6d3cb7a1113ad1237bb83b7bef953216c',
      '580fc555edba9fa0ba6525ecc37a30be00cc626d4ca2eb6c3c71e0d15a4500df',
    ],
  },
  {
    code: 'Z9_6',
    hashes: [
      '385c313dfce1edf48a3f15eb1eab5b21ed957cbfe96a35041b7327e5a15c46bc',
      '14c289f2b138207b33e48709591ef2e00add2751a4531e7d13a36107c3ca7eaf',
      '855cd6049dc18b9b7eba42a540a81083af5adcde849e301fed5cfe6d83adf652',
    ],
  },
  {
    code: 'Z9_6b',
    hashes: [
      'ec0af54fe014f130280eb6d327d8c9b696456246326a584a65e7edd5ffdefdbc',
      '74eff256f05fc09084fb08370da6f64380233413c3fffa464a43adabb512f462',
      '60b67c585bca9d5dbc2382bf9acc49d131d3bbab73a2aaf863322fd28924f5f9',
    ],
  },
  {
    code: 'Z9_7',
    hashes: [
      '4902bbc648585c74e0885efa36fc655c4ec611d0f9b430916075908bb8def866',
      '9222a680ac3d8b0eb2e5ec9da10a6f9a7d73c5e22efb5f774835a83cf9ad1afd',
      '6e3483312338bf8bc34368c90aa06b531658db5c1ee92982cf0b48a952cf00eb',
    ],
  },
  {
    code: 'Z9_10_5',
    hashes: [
      '96c4412da88552018b57e6ad45305b0a42469d3206b581dcca1b0ec8936c96f4',
      '7f924bcaab63c63556cb315956532b16cf46797801a46945b2406eca04934351',
      '6b1389f28cd761640c5eec3914ff67f56d8b8e2cdd6180b334b872c6d781f37c',
    ],
  },
  {
    code: 'Z10',
    hashes: [
      'b9e73fec52be81ee446046431e72944bc5eaeb01dbec321be16d2d6ba22872dc',
      '9452a0ad630cddb7ff63fba4d3e7edb1b72698cde2f95c2ebcbe5f73d7773736',
      '687bbf7fa7fef2cc5a8304dbfa07c6376379ad46d17a6bc64851f92ec57d6f88',
    ],
  },
  {
    code: 'Z6_4',
    hashes: [
      '8ee7d098f1ed1c31ccefdb1c45be741a60d6772ca06ea4a5acb371dea4485499',
      '19bb41b7406d7d4751ad88c7d14cef421b3f206ec526d8f1876843cc7cdfab14',
      'b1f63a6c5ba2cf8c915e1a6aa4a4ca991630cf2cded57475f826cccd01fee1dd',
    ],
  },
  {
    code: 'Z3_4_3',
    hashes: [
      'cb235069e7e4bfc6f60c293f32b46cc6ed702610022b99567d336a76ce6d8246',
      'd8696603c7258f3da087e2d35fb8b69b1e37f97d2c22ccbdcc6cccc739d8afd2',
      'fbef715cfdfb6083977cda2443a4dac3e1182851c737f9589f64cf32bd05ce49',
      '49d04113f9e2cbb5d8eb5b71e67c69be9619c014f0fbcd4d177925430e92235f',
    ],
  },
  {
    code: 'A6_5_7',
    hashes: [
      '5061c52003b6b73e15fbb1be292b8d09db00790b6657f4a7fede3fb3d1b7c230',
      '6413d5dc83f4d1a49114f2ff957464b712d87c606dd468c3af30dc3c4ee3c35c',
      '5ca8e7af89be7d55ddd18234f9b80da84d3f7cc813550a626ba1440582642a47',
    ],
  },
  {
    code: 'A6_6',
    hashes: [
      '4fff998cbc07360d2ab000d1998d49d3120f18f801624137424351be77d53436',
      '892f0ca3f67931b8913c1d388e77a94a783410997a0e8e1675bb63c9b2224597',
      'bbe332e3c1b6a1f12807195ef82af485b00176f3eb4edd01dc51b9d9c3aa05e9',
    ],
  },
  {
    code: 'A9_8',
    hashes: [
      '94342fbed3f844e7f10c06bf22a004dba482b3c6d198bdb0e8b1adb92dba07c5',
      '4a0381c8f5166d0c97eedc4a33be8a5a3d6f13026b737069dfa2c5e17dd5a2bd',
      'd386e5e9dad51f73398a68c4d14cc3cc9e95bfd96e929fc63c6f6fe9066b8f58',
    ],
  },
  {
    code: 'A11_8',
    hashes: [
      '2c99f381aa0e6b451cdf194199ce228ffd50a5ef27f1ef6a9cf825f08e1c3364',
      '8ca654aa81bdbacd9151b7a2944a7b0debc1f3f96d8910484f7178d2e7d2bd11',
      '0c42be356676a67533ead48f9fe41565cfa68114d49bbef26eba6cd8f95f8c4a',
    ],
  },
  {
    code: 'A11_7',
    hashes: [
      '8972a769c0e48ba1258d0a366fb41df35c0116aa9c3ea19be022a05e91b6b8c5',
      'bd3b87796f2cc9e6ab652b8023ac415b725d764277859f1aae5e6079a8825315',
      'b5f3e5e978128c2db15cdf7ea50ba5d4c7229d07418c05d784e617deae280add',
    ],
  },
  {
    code: 'A7_5_4',
    hashes: [
      'c351f424e7517a4ffbd372b1da86b8dd71147fdb280e91e23bdc580223a7799e',
      '2f45e21e35b2f6e4cc8a1e7ab35a873cdcbdbee6552a19350654482f99a55db1',
      'e49dd075c54875b5949304202c0a0f0e0299a8057d70549e5d122f65be992ec2',
    ],
  },
  {
    code: 'A10_5',
    hashes: [
      'ff8f1feedf8585b8a358a08f4cfb097f90dbe1d0be68230d755cbe361945cc43',
      '5ae9b78ff93121527856e6e94e278277801ec5b0baea00c5424f96adcb77fcec',
      'b28bac67c6e7482da134aaa5af6f6637261973dee45529cbe285c10db5381b13',
    ],
  },
  {
    code: 'A9_8b',
    hashes: [
      'd6f1eab0e53280a543565fef14364e62ef4b846f746671ae12751f5d63e416a2',
      'a06dcd657c1c1e85e008e5dabbd07cf3022226e6623f3ccb7b43f82b5fdb4b88',
      '2062a805a780b4ee1c09267da1e3e25190f78ca5f292cbe93d79f06fef01305a',
    ],
  },
];
