// Victoria Vega Bernal - 00000247804

//Creamos el modelo autor
export default (sequelize, DataTypes) => {
    //Definimos el modelo
    const Autor = sequelize.define("Autor", {
        //Definimos los atributos del modelo (nombre, nacionalidad y biografía)
        nombre: {
            type: DataTypes.STRING,
            //Declaramos que nombre no puede estar vacío (es obligatorio)
            allowNull: false,
        },
        //Nacionalidad y biografía no es obligatorio
        nacionalidad: DataTypes.STRING,
        biografia: DataTypes.TEXT
    });

    //Le asignamos una relación uno a muchos con libro, ya que un autor puede tener muchos libros
    Autor.associate = (modelos) => {
        Autor.hasMany(modelos.Libro, {
            //Definimos la clave foránea
            foreignKey: 'autorId',
            as: 'libros'
        });
    }
    return Autor;
}