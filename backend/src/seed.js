import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Puesto from './models/Puesto.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/Mercado-comida';

const usuariosBase = [
  { nombre: 'Admin Principal', username: 'admin1', email: 'admin1@questa.com', password: 'password123', role: 'admin' },
  { nombre: 'Admin Moderador', username: 'admin2', email: 'admin2@questa.com', password: 'password123', role: 'admin' },

  { nombre: 'Luis Antonio Cuevas Ortiz', username: 'luis', email: 'luis@correo.com', password: 'password123', role: 'user' },
  { nombre: 'Juan Pablo Chavez Ramirez', username: 'juan', email: 'juan@correo.com', password: 'password123', role: 'user' },
  { nombre: 'Rodrigo Yahir Hernandez Caro', username: 'rodrigo', email: 'rodrigo@correo.com', password: 'password123', role: 'user' },
  { nombre: 'Juan Carlos Rodriguez Ulloa', username: 'ulloa', email: 'ulloa@correo.com', password: 'password123', role: 'user' },
];

async function runSeed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB:', MONGODB_URI);

    await Puesto.deleteMany({});
    await User.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const usuariosConHash = await Promise.all(
      usuariosBase.map(async (u) => ({
        ...u,
        password: await bcrypt.hash(u.password, salt),
      }))
    );

    const usuariosCreados = await User.insertMany(usuariosConHash);
    console.log(`👤 ${usuariosCreados.length} usuarios insertados.`);

    const randomUser = () =>
      usuariosCreados[Math.floor(Math.random() * usuariosCreados.length)]._id;

    const puestosData = [
    // ================= TORREÓN =================
    {
        nombre: 'Tortas La Blanquita',
        platilloTipico: 'Lonches de carnitas y cubanos',
        zona: 'Torreón',
        tipo: 'Desayunos y Almuerzos',
        horario: '09:00 - 20:30',
        descripcion: 'Lonchería lagunera con varias sucursales. Sucursal Independencia: Blvd. Independencia 1100, Centro, Torreón, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLfG40imyX2VA2XjKp3eJwWNkZPUd7mXQttoKdpdkImaBzz9sY21zaPZWvYynMDJiQz2aBFJXKq0AtD4pKMBf0jRLakiHSgADLpjbkLxZ3kTkN0VzRJp3zOMx2IQWEcoZBAdy3QiDw=w426-h240-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Lonches El Payo',
        platilloTipico: 'Lonches de carnitas con aguacate',
        zona: 'Torreón',
        tipo: 'Desayunos y Almuerzos',
        horario: 'Lun a Sáb 11:00 - 19:00, Dom 13:00 - 18:00',
        descripcion: 'Puesto muy conocido por sus lonches laguneros bien servidos. Avenida Juárez, Cuarto de Cobián Centro, 27000 Torreón, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdYBk64-LmTNLVdWMQjnwsH1iqjg7LFMQpoBsP09DEogSV8LhuC1Z-VjIquBaVE1vUZhPkfICHyYt4a9ZYdrDZs2KPZBB05rg4QtCgU2fDwKM6XIjF0JUrIuDDdqXmZUySfa5eF=w503-h240-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Taquería La Joya',
        platilloTipico: 'Tacos de adobada y suadero',
        zona: 'Torreón',
        tipo: 'Tacos y Antojitos',
        horario: '12:30 - 01:00 (Viernes y Sabado hasta las 03:00)',
        descripcion: 'Taquería tradicional de Torreón. Ubicada en Av. Matamoros 109, Primero de Cobián Centro, 27000 Torreón, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLe_fBSQ4u4i6EQ3ldJN49QjtvNrTDb0JKbyQLtuY4m8E6qIn4kP5zuMFUR0ks-waPp02vkkSB4vB7qa53iv13IHaGF2cgcGMsCb61tBTvbqMhi18ZA8scPAysxMl_3K2c_ox8b4ZAtME_0=w408-h297-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Gorditas La Pestaña',
        platilloTipico: 'Gorditas de guisos laguneros',
        zona: 'Torreón',
        tipo: 'Desayunos y Almuerzos',
        horario: '08:00 - 14:00',
        descripcion: 'Gorditas con variedad de guisos para desayunar o almorzar. Ubicadas en Calz Cuauhtemoc 1603, Primero de Cobián Centro, 27000 Torreón, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcUDFyk2R3xzWBmj3M-D8e1oMfJl7uV213jaWQIuId9V8MiKMbjJNsSPbTm-yA142TJjTlQTgiRzln_mqZ640hzKogGA_5Pj3NoomTfaVVxKWCZu2rHytTKKFarsydUcfd9xTxE=w426-h240-k-no',
        creadoPor: randomUser(),
    },

    {
       nombre: 'Tosticentro',
       platilloTipico: 'Elotes preparados, en vaso, entero o con botana',          // confirmar
       zona: 'Torreón',
       tipo: 'Botanas y Snacks',
       horario: '09:00 - 20:00',
       descripcion: 'Botanas preparadas con elote en el Centro de Torreón. Ubicados en Av Hidalgo 1312, Primitivo Centro, 27000 Torreón, Coah. A un costado de la superfarmacia Medexx',
       imagenUrl: '',
       creadoPor: randomUser(),
    },
    {
       nombre: 'Elotes Parisina',
       platilloTipico: 'PLATILLO',
       zona: 'Torreón',
       tipo: 'Botanas y Snacks',                 
       horario: '',
       descripcion: 'Puesto ubicado frente a Parisina con sus elotes de renombre, en el Centro de Torreón.',
       imagenUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLqWivz8_pBA43-SBm-5evX6QA6HTWEkV_g8ubJiYMpV2166Jkov83P9E&s=10',
       creadoPor: randomUser(),
    },

    // ================= GÓMEZ PALACIO =================
    {
        nombre: 'Lonches Don Vick',
        platilloTipico: 'Lonches de carnitas con aguacate',
        zona: 'Gómez Palacio',
        tipo: 'Desayunos y Almuerzos',
        horario: '10:30 - 19:00',
        descripcion: 'Lonchería popular del centro. Ubicada en col., C. Escobedo 152, Zona Centro, Gómez Palacio, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLfoEKkYJdwF8jsy1hJtXDgArDAcVK0p2Kt9xElWv2N0fIDVYfYrmOG4vPZoeF6nuwtuFvmhIRTyhMjgNNxdkxUUJ1BguSsB8rDoLba8bc2kQTNmJShJsPEzCeA2RQ5Sw1pJFNVWtSJ32l4=w408-h441-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Gorditas de Pensiones',
        platilloTipico: 'Gorditas de chicharrón prensado',
        zona: 'Gómez Palacio',
        tipo: 'Desayunos y Almuerzos',
        horario: '07:30 - 14:00',
        descripcion: 'Gorditas de maíz y harina con varios guisos, frente al edificio de Pensiones. C. Durango 120, Zona Centro, 35090 Gómez Palacio, Dgo.',
        imagenUrl: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=600',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Los Raqueles',
        platilloTipico: 'Flautas y tacos de guisado',
        zona: 'Gómez Palacio',
        tipo: 'Tacos y Antojitos',
        horario: '17:30 - 23:30 (lunes cerrado)',
        descripcion: 'Lugar de antojitos para la cena. Ubicado en C. Durango 148, Zona Centro, 35000 Gómez Palacio, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLfDty1RIi48JtkJL5_xzbk7qmxu_zN8-29FsavcdRk5BPZUjV5RVJpaiRDYBotym51YLd4FvEt7P6hHRu6P5qzUp0iRlmnFcf8qpxZoAFtIQUZGywy6jGmj4200u9DsNcnKfRyjaHVxuMTq=w426-h240-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Gordibachi',
        platilloTipico: 'Gorditas y guisados',
        zona: 'Gómez Palacio',
        tipo: 'Desayunos y Almuerzos',
        horario: 'Lun a Vie 08:30 - 15:00, Sáb 08:30 - 14:00, Dom 09:00 - 14:00',
        descripcion: 'Restaurante de sabor casero con gorditas y guisos. Ubicados en 35000, Av Morelos 576, Zona Centro, 35000 Gómez Palacio, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdb81ZK2NWxKnRfrUVaDcrhuauu0sJlfa8ApUGLhbEUgQ3-zILUNz_lhRnpaMaMAf7HrLuUI1hv7g0k96N558EBO8aC8F6Mvqqf-y9eu3W6XtamDEA-vvtrvmWil9WHNbCz2OjNRA=w428-h240-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Tacos Don Chancho',
        platilloTipico: 'Tacos',
        zona: 'Gómez Palacio',
        tipo: 'Tacos y Antojitos',
        horario: 'Lun a Vie 08:30 - 15:00, Sáb 08:30 - 14:00 (domingo cerrado)',
        descripcion: 'Tacos bien servidos para desayunar o comer. Ubicados en A Cuatro Ciénegas 228, Parque Industrial, 35079 Gómez Palacio, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdm-dC3Y-YlfaJ8yZlyDArCWAHtrrGYlUYo8Amsbnbl0gQo3E7sGgsi97JplHkpNzKiNw62LVUZLQGqc7N1yI3NGdo_TC3PnlTBbfAUtpyPLdxtTUPMUQNbwAY1gJnNxkpoIKwuEsqtLtUv=w408-h306-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Jugos y Licuados del Bosque',
        platilloTipico: 'Jugos naturales y licuados',
        zona: 'Torreón',
        tipo: 'Bebidas y Aguas Frescas',
        horario: '07:00 - 22:00',
        descripcion: 'Jugos y licuados tradicionales junto al Bosque Venustiano Carranza. Sobre C. Juan Pablos 34, Tercero de Cobián Centro, 27000 Torreón, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcqaSMnoEYXI4oFeysCrVlAIbLMbVDl0bGAZVmHP57Ioso0XnNWZWmlJBPFKozzYEj9N_QgT3WTOJlM1s7hj8J5w8WpuU0sh4RMHhaiPlHQnUA7jwiK1FNeB9CV9NzEUe8aWgxy=w408-h725-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'El Asadorsito',
        platilloTipico: 'Carne asada al carbón con frijoles charros',
        zona: 'Torreón',
        tipo: 'Parrilla y Cortes',
        horario: 'Jue a Sáb 13:00 - 22:00, Dom 13:00 - 19:00 (Lunes a Miércoles cerrado)',
        descripcion: 'Carne asada estilo casero en paquetes con cebollitas, salchicha y frijoles charros. Ubicado en 6 de Octubre 1059, Tercero de Cobián Centro, 27000 Torreón, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLc0S2zvtCYNyBAkezgEyHPQf_Z8VEx677Dv7yE6iBC7DTm-JSMkXmg13G2BTCqOJS_Zzbah1uw7f6ZlhUerFAaW5RGqITouWXdaSAdIH1W2lMq9vEoPyG9a6-l801buPklEjCk-9YuRTnGw=w426-h240-k-no',
        creadoPor: randomUser(),
    },

    // ================= LERDO =================
    {
        nombre: 'Nieve Chepo',
        platilloTipico: 'Nieve de garrafa',
        zona: 'Lerdo',
        tipo: 'Postres y Nieves',
        horario: '11:10 - 21:00 (domingo desde las 11:30)',
        descripcion: 'Nieve tradicional de Lerdo. Ubicada en el Parque Victoria, Av. Francisco Sarabia, Zona Centro, 35150 Lerdo, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdcHwVLJy9oz-fDtMzGQkYy5C4lrgT9hfhzHD5VlpQFXGxv_sMtHjXbvxRerYSPrewduSOYVMZr-yY0RpoiSHth-UTsK6ZL9c8Utb55Zcuu6rar1uDk6DV7hpLbADIBx5zbLhSh=w408-h272-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Lonchería Mingo',
        platilloTipico: 'Lonches de adobada',
        zona: 'Lerdo',
        tipo: 'Tacos y Antojitos',
        horario: '13:00 - 00:00',
        descripcion: 'Lonchería conocida del centro de Lerdo. Ubicada en C. Juan Aldama 201, Zona Centro, 35150Lerdo, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcELEVauJ1SQdOzyKKfwtvTp1DhNoUrkjH-tlpBb4QoVdSxU-ECSqi0YstmTX7T3k818LgucyFPUy2JMW5Mhl7N17cy--pXYVmGm1TvY_Aopu7uY9kPQXDn8bc3ldCuTL6oFrgv=w408-h306-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Gorditas Cristy',
        platilloTipico: 'Gorditas de asado rojo dulce',
        zona: 'Lerdo',
        tipo: 'Desayunos y Almuerzos',
        horario: 'Abierto 24 horas', 
        descripcion: 'Gorditas y licuados a precio accesible. Ubicada en Vicente Guerrero 630, 35150 Lerdo, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLfX5Z8gV5uqvR2lDWUioHz6NjYEFsFHdX_ZljHfzM5LXghE7SXQ3jibEa_0xi-qS6CxpxYGsxhS8StprL3I_TjGhhxpt7OHugTugFAJbnRHty5h6O63Dp3vYEhD0X-MpuEBx_t0ew=w408-h306-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'La Taquiza del Güero',
        platilloTipico: 'Tacos de costilla',
        zona: 'Lerdo',
        tipo: 'Tacos y Antojitos',
        horario: 'Lun a Vie 17:00 - 01:00, Sáb y Dom 13:00 - 01:00',
        descripcion: 'Taquería con salsas picosas. Ubicado en Agustín Castro 962, Villa Jardín, 35168 Lerdo, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcn3wk4f47vstleBcADvMC1DZGcOxeYLvCPKIgKTnsgJ5ptcXI8GpAXxvfhfzsc6fW-t3ErwUXqK-ZSI6xY6wlIEgLMWGsHk3hmCi1mJXkrzZBTCx7XBh6V0nbZT7DWyRc7AN94Qb8ywhOd=w408-h544-k-no',
        creadoPor: randomUser(),
    },
    {
        nombre: 'Birria San José',
        platilloTipico: 'Birria y quesabirrias con consomé',
        zona: 'Lerdo',
        tipo: 'Desayunos y Almuerzos',
        horario: '08:00 - 22:00',
        descripcion: 'Restaurante de birria en el centro. Av. Francisco Sarabia 265, Zona Centro, 35150Lerdo, Dgo.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcEUWu-DlfbqTzE87zl9YHI6RxD61yjcmhKkOIc45hBBD6MsKM3zUWSFVVlTAXXPbAQMa7-25YPK66onhazuYwDp13QstXwouMLiz2CJfOjFMJ0biQhXY5K_1obJjUjjIeI_2Wk=w425-h240-k-no',
        creadoPor: randomUser(),
    },
      // ================= MATAMOROS =================
      {
        nombre: 'Pescadería Mazatlan de Don Evaristo',
        platilloTipico: 'Pescado a la mantequilla, Camarones a la mexicana',
        zona: 'Matamoros',
        tipo: 'Mariscos',
        horario: '08:00 - 20:00 a excepción de los martes que cierra',
        descripcion: 'Marisquería de ambiente familiar, conocida por servir mariscos frescos a precios accesibles, contando con buen catalogo de cervezas y cócteles. Ubicada sobre la Carretera Torreón–Matamoros (alrededor del #3020), en el Ejido Santo Tomás, 27449 Matamoros, Coah.',
        imagenUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600',
        creadoPor: randomUser(),
      },

      // ================= SAN PEDRO =================
      {
        nombre: 'La Estancia',
        platilloTipico: 'Variado de desayunos y almuerzos',
        zona: 'San Pedro',
        tipo: 'Desayunos y Almuerzos',
        horario: '08:30 - 22:00',
        descripcion: 'Restaurante de tradición en San Pedro desde 1960, muy concurrido tanto para desayunos como para comidas y cenas. Ubicado en Calle Av. Morelos Coahuila 21, Centro, 27800 San Pedro, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AL4_8WhmlW5HJVuGgZNyhMpMs1H2y3epo65uOJApy19YrGxfaLK8Pjg-8V2WGK-kRwfK_yFAEs97GVW40Tf_j3Ri4Krdwrvjfo1_0cD0f_ipE30zbWS601MkPAsQKxU_6-yi0N9uymDW=w408-h541-k-no',
        creadoPor: randomUser(),
      },

      // ================= VIESCA =================
      {
        nombre: 'Los lampazos',
        platilloTipico: 'Gorditas de harina y maíz',
        zona: 'Viesca',
        tipo: 'Desayunos y Almuerzos',
        horario: '08:00 - 13:00',
        descripcion: 'Gorditas de harina y maiz preparadas al momento con guisados tradicionales. Ubicados en Av. Ignacio Aldama 60, Colonia Centro, 27480 Viesca, Coah.',
        imagenUrl: 'https://lh3.googleusercontent.com/grass-cs/AABkmLenTqtOyMgvjm1XCy1VtTRbs8nmZybYfJW9Wb5M51S9Bfuu9nM_pIESK79TA5yTvtBfX7FwJvK__9OjUrgiysj1i8JlFsqdQ0R7Xfic_zX0MlW9-M1BHv_hKjNmGqIqP6L4UTZO=w408-h306-k-no',
        creadoPor: randomUser(),
      },

      // ================= SALTILLO =================
      {
        nombre: 'Dinoquesadillas',
        platilloTipico: 'Dinoquesadilla de guisos norteños',
        zona: 'Saltillo',
        tipo: 'Tacos y Antojitos',
        horario: '09:00 - 17:00',
        descripcion: 'Famosas quesadillas de masa de maíz artesanal con forma de dinosaurio. Ubicadas en C. José María Morelos y Pavon 170, Zona Centro, 25000 Saltillo, Coah.',
        imagenUrl: 'https://www.google.com/maps/place/Dinoquesadillas/@25.4212951,-101.0023085,3a,75y,90t/data=!3m8!1e2!3m6!1sCIABIhADwFqky6V5K0x2HdSq48rQ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FANWiy9RYxr5P0ufVoCW1Q3Vqi7mMEXnoKFMGqWzq2hidfbHSrfkD6ViH6zFCLzmx-R4d-MjwQQAzFusTZnSd5o3d4XjIHa6WZWZY4YLHVxPxa7uJBw0CJSPiJZmThzJ7gFPRTCjQ4YG5MNwRDH3n%3Dw203-h152-k-no!7i4032!8i3024!4m7!3m6!1s0x868873415c82610b:0x71a2672d4df1c1f3!8m2!3d25.421337!4d-101.0023692!10e5!16s%2Fg%2F11r_k60trc?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D#',
        creadoPor: randomUser(),
      },
    ];

    const puestosCreados = await Puesto.insertMany(puestosData);
    console.log(`🌮 ${puestosCreados.length} puestos insertados correctamente.`);
  } catch (error) {
    console.error('❌ Error ejecutando el seed:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

runSeed();