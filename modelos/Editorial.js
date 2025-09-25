// Victoria Vega Bernal - 00000247804

//Creamos el modelo Editorial
export default (sequelize, DataTypes) => {
    //Definimos el modelo
    const Editorial = sequelize.define("Editorial", {
        //Definimos los atributos del modelo (nombre y país)
        nombre: {
            //Declaramos que nombre no puede estar vacío (es obligatorio)
            type: DataTypes.STRING,
            allowNull: false
        },
        //País no es obligatorio
        pais: DataTypes.STRING
    });

    //Le asignamos una relación uno a muchos con libro, ya que una editorial puede tener muchos libros
    Editorial.associate = (modelos) => {
        Editorial.hasMany(modelos.Libro, {
            //Definimos la clave foránea
            foreignKey: 'editorialId',
            as: 'libros'
        });
    }
    return Editorial;
}