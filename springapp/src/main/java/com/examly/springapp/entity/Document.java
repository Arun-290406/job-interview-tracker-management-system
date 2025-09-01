import jakarta.persistence.*;

@Entity
@Table(name = "documents")
public class Document {

    @Id
    private int id;
    private int userId;
    private String fileName;
    private String fileType;
    private String filePath;
    private long fileSize;
    private String status;
    private String uploadedDate;
    private String updatedDate;
}
