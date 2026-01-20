using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Reflection.Emit;

namespace StudentMasterDetails.Server.Models
{
    [Table(nameof(Student))]
    public class Student
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int StudentID { get; set; }

        [Required(ErrorMessage = "Student name is required")]
        public string Name { get; set; }

        [Required(ErrorMessage = "Roll number is required")]
        public string RollNo { get; set; }

        [Range(1, 100, ErrorMessage = "Age must be between 1 and 100")]
        public int Age { get; set; }

        [Required(ErrorMessage = "Gender is required")]
        public string Gender { get; set; }

        public string? ImagePath { get; set; }

        public bool IsActive { get; set; }

        [Required(ErrorMessage = "Admission date is required")]
        [DataType(DataType.Date)]
        public DateTime AdmissionDate { get; set; }

        [Required]
        [ForeignKey(nameof(Class.ClassID))]
        public int ClassID { get; set; }

        public Class? Class { get; set; }
    }

    [Table(nameof(Class))]
    public class Class
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ClassID { get; set; }

        [Required]
        public string ClassName { get; set; }

        public ICollection<Student>? Students { get; set; }
    }

    public class StudentsAPIContext : DbContext
    {
        public StudentsAPIContext(DbContextOptions<StudentsAPIContext> options)
            : base(options)
        {
        }

        public DbSet<Student> Student { get; set; }
        public DbSet<Class> Class { get; set; }

        
    }
}
