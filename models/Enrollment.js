module.exports= (sequelize, DataTypes) => {
    const Enrollment = sequilize.define("Enrollment", {
        enrollment_date: {
            types: DataTypes.DATE,
            alowNull: false,
        },

        status: {
            types:DataTypes.STRING,
            allowNull: false,
        },
    });

    Enrollment.associate = (models) =>{
        Enrollment.belongsTo(models.Student);
        Enrollment.belongsTo(models.course);
    };

    return Enrollment;
};