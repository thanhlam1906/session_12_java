public class Computer extends Asset {
    private String ram;
    private String cpu;

    public Computer() {}

    public Computer(String assetCode, String name, double purchasePrice, int yearsUsed, String ram, String cpu) {
        super(assetCode, name, purchasePrice, yearsUsed);  // Dùng super() để gán thuộc tính chung
        this.ram = ram;
        this.cpu = cpu;
    }

    public String getRam() { return ram; }
    public void setRam(String ram) { this.ram = ram; }

    public String getCpu() { return cpu; }
    public void setCpu(String cpu) { this.cpu = cpu; }

    // Override: Khấu hao 20% mỗi năm
    @Override
    public double getMarketValue() {
        return purchasePrice * Math.pow(0.8, yearsUsed);
    }

    @Override
    public String toString() {
        return String.format("| %-10s | %-22s | %,15.0f | %d năm | Máy tính      | RAM: %-6s | CPU: %-12s | Giá trị hiện tại: %,15.0f |",
                assetCode, name, purchasePrice, yearsUsed, ram, cpu, getMarketValue());
    }
}
