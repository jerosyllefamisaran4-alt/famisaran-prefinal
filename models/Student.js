module.export = (sequelize, DataTypes) => {
    const Student = sequelize.define("Student", {
        fullname: {
            type: DataTypes.STRING,
            allowNull: false       
        },

        email: {
            type: DataTypes.STRING,
            allowNull:false
        }
    });

    Student.associate =(models) => {
        Student.hasMany(models.Enrollment);
    };

    return Student;
};