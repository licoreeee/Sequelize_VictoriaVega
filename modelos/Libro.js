// Victoria Vega Bernal - 00000247804

//Creamos el modelo libro
export default (sequelize, DataTypes) => {
    //Definimos el modelo
    const Libro = sequelize.define("Libro", {
        //Definimos los atributos del modelo (título y año de publicación)
        titulo: {
            //Título no puede estar vacío (es obligatorio)
            type: DataTypes.STRING,
            allowNull: false
        },
        //Año de publicación no es obligatorio
        anioPublicacion: DataTypes.INTEGER
    });

    //Le asignamos una relación muchos a uno con autor, ya que un libro tiene un autor
    Libro.associate = (modelos) => {
        Libro.belongsTo(modelos.Autor, {
            foreignKey: 'autorId',
            as: 'autor'
        });

        //Le asignamos una relación muchos a uno con editorial, ya que un libro tiene una editorial
        Libro.belongsTo(modelos.Editorial, {
            foreignKey: 'editorialId',
            as: 'editorial'
        });
    }   
    return Libro;
}