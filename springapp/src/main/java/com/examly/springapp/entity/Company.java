import jakarta.persistence.*;

@Entity
@Table(name = "companies")
public class Company {

    @Id
    private int id;
    private String name;
    private String industry;
    private String sizeCategory;
    private String location;
    private String website;
    private String description;
    private double cultureRating;
    private double workLifeBalanceRating;
    private double careerGrowthRating;
    private boolean isRemoteFriendly;
    private String applicationDifficulty;
    private int averageResponseTimeDays;
    private int hiringProcessLengthDays;
    private String createdDate;
    private String updatedDate;
}
