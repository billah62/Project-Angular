using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using StudentMasterDetails.Server.Models;

[Route("[controller]")]
[ApiController]
public class ClassesController : ControllerBase
{
    private readonly StudentsAPIContext _context;
    private readonly IWebHostEnvironment _env;

    public ClassesController(StudentsAPIContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    // -------------------- Class CRUD --------------------

    // GET: Classes
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Class>>> GetClasses()
    {
        return await _context.Class
            .Include(c => c.Students)
            .ToListAsync();
    }

    // GET: Classes/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Class>> GetClass(int id)
    {
        var cls = await _context.Class
            .Include(c => c.Students)
            .FirstOrDefaultAsync(c => c.ClassID == id);

        if (cls == null)
            return NotFound();

        return cls;
    }

    // POST: Classes
    [HttpPost]
    public async Task<ActionResult<Class>> PostClass(Class cls)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        _context.Class.Add(cls);
        await _context.SaveChangesAsync();

        return Ok(cls);
    }

    // PUT: Classes/5
    [HttpPut("{id}")]
    public async Task<IActionResult> PutClass(int id, Class cls)
    {
        if (id != cls.ClassID)
            return BadRequest();

        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var existingClass = await _context.Class.FindAsync(id);
        if (existingClass == null)
            return NotFound();

        existingClass.ClassName = cls.ClassName;
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: Classes/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteClass(int id)
    {
        var cls = await _context.Class.FindAsync(id);
        if (cls == null)
            return NotFound();

        _context.Class.Remove(cls);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // -------------------- Student CRUD --------------------

    // GET: Classes/students
    [HttpGet("students")]
    public async Task<ActionResult<IEnumerable<Student>>> GetStudents()
    {
        return await _context.Student.Include(s => s.Class).ToListAsync();
    }

    // GET: Classes/students/5
    [HttpGet("students/{id}")]
    public async Task<ActionResult<Student>> GetStudent(int id)
    {
        var student = await _context.Student
            .Include(s => s.Class)
            .FirstOrDefaultAsync(s => s.StudentID == id);

        if (student == null)
            return NotFound();

        return student;
    }

    // POST: Classes/students
    [HttpPost("students")]
    public async Task<ActionResult<Student>> PostStudent(Student student)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        _context.Student.Add(student);
        await _context.SaveChangesAsync();

        return Ok(student);
    }

    // PUT: Classes/students/5
    [HttpPut("students/{id}")]
    public async Task<IActionResult> PutStudent(int id, Student student)
    {
        if (id != student.StudentID)
            return BadRequest();

        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var existingStudent = await _context.Student.FindAsync(id);
        if (existingStudent == null)
            return NotFound();

        existingStudent.Name = student.Name;
        existingStudent.RollNo = student.RollNo;
        existingStudent.Age = student.Age;
        existingStudent.Gender = student.Gender;
        existingStudent.IsActive = student.IsActive;
        existingStudent.AdmissionDate = student.AdmissionDate;
        existingStudent.ClassID = student.ClassID;

        await _context.SaveChangesAsync();
        return NoContent();
    }

    // DELETE: Classes/students/5
    [HttpDelete("students/{id}")]
    public async Task<IActionResult> DeleteStudent(int id)
    {
        var student = await _context.Student.FindAsync(id);
        if (student == null)
            return NotFound();

        _context.Student.Remove(student);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // -------------------- Student Image Upload --------------------

    // POST: Classes/students/5/upload-image
    [HttpPost("students/{id}/upload-image")]
    public async Task<IActionResult> UploadImage(int id, IFormFile file)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded");

        var student = await _context.Student.FindAsync(id);
        if (student == null)
            return NotFound("Student not found");

        var uploadsFolder = Path.Combine(_env.WebRootPath, "uploads");
        if (!Directory.Exists(uploadsFolder))
            Directory.CreateDirectory(uploadsFolder);

        var fileName = $"{Guid.NewGuid()}_{file.FileName}";
        var filePath = Path.Combine(uploadsFolder, fileName);

        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        student.ImagePath = $"/uploads/{fileName}";
        await _context.SaveChangesAsync();

        return Ok(new { student.StudentID, student.ImagePath });
    }
}
