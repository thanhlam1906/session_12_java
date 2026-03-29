public class Coffee extends Drink {

    public Coffee() {}

    public Coffee(String id, String name, double price) {
        super(id, name, price);
    }

    // Override: cách pha chế Cà phê
    @Override
    public String prepare() {
        return "Pha bằng máy";
    }
}
