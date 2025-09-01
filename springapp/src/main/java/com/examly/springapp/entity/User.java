import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    private int id;
    private String username;
    private String email;
    private String passwordHash;
    private Role role;
    private boolean isActive;
    private boolean emailVerified;
    private String createdDate;
    private String lastLogin;
    private int profileCompletionPercentage;
}
