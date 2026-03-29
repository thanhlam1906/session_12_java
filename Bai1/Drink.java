public abstract class Drink implements IPromotion {
    private String id;
    private String name;
    private double price;

    public Drink() {}

    public Drink(String id, String name, double price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    // Encapsulation: private fields with getters/setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }

    // Phương thức trừu tượng - cách pha chế
    public abstract String prepare();

    // Implement IPromotion: giảm giá theo %
    @Override
    public void applyDiscount(double percentage) {
        this.price = this.price - (this.price * percentage / 100);
    }

    @Override
    public String toString() {
        return String.format("| %-8s | %-25s | %,12.0f VND | %-35s |",
                id, name, price, prepare());
    }
}
