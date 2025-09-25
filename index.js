// Victoria Vega Bernal - 00000247804

//Importamos el sequelize y los modelos
import { Sequelize, DataTypes } from "sequelize";
import autorModelo from "./modelos/Autor.js";
import editorialModelo from "./modelos/Editorial.js"
import libroModelo from "./modelos/Libro.js";

//Configuramos la conexión a la base de datos y declaramos los datos como usuario, contraseña, host y dialecto
const sequelize = new Sequelize('biblioteca', 'root', 'root', { 
    host: 'localhost', 
    dialect: 'mysql' });

//Definimos los modelos
const Autor = autorModelo(sequelize, DataTypes);
const Editorial = editorialModelo(sequelize, DataTypes);
const Libro = libroModelo(sequelize, DataTypes);

//Definimos las relaciones entre los modelos
Autor.associate({ Libro });
Editorial.associate({ Libro });
Libro.associate({ Autor, Editorial });

//Función para resincronizar con la BD y actualizar la biografía del autor
async function nuevaConexion() {
    try {
        //Resincronizamos con la BD
        await sequelize.sync({ alter: true });

        //Actualizamos el modelo autor con biografía
        await Autor.update({
            biografia: 'Escritora mexicana nacia en Guasave, Sin.' },
            { where: { id: 2 } }                                     
        );

        //Lo obtenemos e imprimimos
        const autorActualizado = await Autor.findByPk(2);
        console.log('Autor actualizado:', autorActualizado.toJSON());
        
    //Catch por si hay algún error en la ejecución
    } catch (error) {
        console.error('Error en la ejecución:', error);
    }  
}

nuevaConexion()

//Función principal para probar nuestra conexión a la BD
/*async function main() {
    //Hacemos la autenticación de la conexión y creamos las tablas
    await sequelize.sync({ force: true });
    
    //Creamos instancias de ejemplo de los modelos para las pruebas
    const autor = await Autor.create({ nombre: 'Kevin Brooks', nacionalidad: 'Inglés' });
    const autor2 = await Autor.create({ nombre: 'Inés de la Cruz', nacionalidad: 'Mexicana' });

    const editorial = await Editorial.create({ nombre: 'A través del espejo', pais: 'México' });
    const editorial2 = await Editorial.create({ nombre: 'De bolsillo', pais: 'México' });

    const libro = await Libro.create({
        titulo: 'Candy',
        anioPublicacion: 2005,
        autorId: autor.id,
        editorialId: editorial.id
    });

    const libro2 = await Libro.create({
        titulo: 'Una visita inesperada',
        anioPublicacion: 2017,
        autorId: autor2.id,
        editorialId: editorial2.id
    });

    //Imprimimos el libro creado
    console.log('Libro creado: ', libro.toJSON());

    //Obtenemos todos los libros con sus autores y editoriales
    const libros = await Libro.findAll({
        include: ['autor', 'editorial']
    });

    //Imprimimos el listado de libros obtenidos
    console.log('Listado de libros: ', JSON.stringify(libros, null, 2));

    //Actualizamos el título del libro
    await libro.update({ 
        titulo: 'Título nuevo' 
    });

    //Lo imprimimos
    console.log('Libro creado: ', libro.toJSON());

    //Eliminamos el libro
    await libro.destroy();
}

//Catch por si hay algún error en la ejecución
main().catch((err) => {
    console.log('Error en la ejecucion: ', err);
});*/