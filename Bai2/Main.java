import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    static ArrayList<Asset> assetList = new ArrayList<>();
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        int choice;
        do {
            printMenu();
            System.out.print("👉 Chọn chức năng: ");
            choice = Integer.parseInt(sc.nextLine().trim());

            switch (choice) {
                case 1: addAsset();          break;
                case 2: showReport();        break;
                case 3: searchMenu();        break;
                case 4: updatePrice();       break;
                case 5:
                    System.out.println("\n✅ Cảm ơn bạn đã sử dụng Asset Manager. Tạm biệt!");
                    break;
                default:
                    System.out.println("⚠️  Lựa chọn không hợp lệ. Vui lòng chọn lại.");
            }
        } while (choice != 5);
    }

    // ==================== MENU ====================
    static void printMenu() {
        System.out.println("\n╔══════════════════════════════════════════╗");
        System.out.println("║     💻 HỆ THỐNG QUẢN LÝ TÀI SẢN       ║");
        System.out.println("║          « Asset Manager »              ║");
        System.out.println("╠══════════════════════════════════════════╣");
        System.out.println("║  1. 📝 Nhập tài sản                    ║");
        System.out.println("║  2. 📊 Xuất báo cáo khấu hao           ║");
        System.out.println("║  3. 🔍 Tìm kiếm tài sản               ║");
        System.out.println("║  4. ✏️  Sửa giá mua                    ║");
        System.out.println("║  5. 🚪 Thoát                           ║");
        System.out.println("╚══════════════════════════════════════════╝");
    }

    // ==================== 1. NHẬP TÀI SẢN ====================
    static void addAsset() {
        System.out.println("\n--- Nhập tài sản mới ---");
        System.out.println("1. Máy tính");
        System.out.println("2. Thiết bị mạng");
        System.out.print("Chọn loại: ");
        int type = Integer.parseInt(sc.nextLine().trim());

        System.out.print("Nhập mã tài sản: ");
        String code = sc.nextLine().trim();

        // Kiểm tra trùng mã
        for (Asset a : assetList) {
            if (a.getAssetCode().equalsIgnoreCase(code)) {
                System.out.println("⚠️  Mã tài sản đã tồn tại! Hủy thao tác.");
                return;
            }
        }

        System.out.print("Nhập tên tài sản: ");
        String name = sc.nextLine().trim();

        System.out.print("Nhập giá mua: ");
        double price = Double.parseDouble(sc.nextLine().trim());

        System.out.print("Nhập số năm đã sử dụng: ");
        int years = Integer.parseInt(sc.nextLine().trim());

        switch (type) {
            case 1:
                System.out.print("Nhập RAM (VD: 16GB): ");
                String ram = sc.nextLine().trim();
                System.out.print("Nhập CPU (VD: Intel i7): ");
                String cpu = sc.nextLine().trim();
                assetList.add(new Computer(code, name, price, years, ram, cpu));
                System.out.println("✅ Đã thêm Máy tính thành công!");
                break;
            case 2:
                System.out.print("Nhập số cổng mạng: ");
                int ports = Integer.parseInt(sc.nextLine().trim());
                assetList.add(new NetworkDevice(code, name, price, years, ports));
                System.out.println("✅ Đã thêm Thiết bị mạng thành công!");
                break;
            default:
                System.out.println("⚠️  Loại không hợp lệ!");
        }
    }

    // ==================== 2. XUẤT BÁO CÁO ====================
    static void showReport() {
        if (assetList.isEmpty()) {
            System.out.println("\n📭 Danh sách tài sản trống.");
            return;
        }

        System.out.println("\n================================= BÁO CÁO KHẤU HAO TÀI SẢN =================================");
        System.out.printf("| %-10s | %-22s | %15s | %-6s | %-13s | %-10s | %-12s | %25s |\n",
                "Mã TS", "Tên", "Giá mua", "Sử dụng", "Loại", "Chi tiết 1", "Chi tiết 2", "Giá trị hiện tại");
        System.out.println("─".repeat(145));

        // Đa hình: gọi getMarketValue() trên từng đối tượng
        for (Asset a : assetList) {
            showValue(a);  // Polymorphism
        }

        System.out.println("═".repeat(145));
        System.out.printf("📊 Tổng số tài sản: %d\n", assetList.size());
    }

    // Đa hình: phương thức showValue in giá trị hiện tại của bất kỳ tài sản nào
    static void showValue(Asset a) {
        System.out.println(a.toString());
    }

    // ==================== 3. TÌM KIẾM (OVERLOADING) ====================
    static void searchMenu() {
        System.out.println("\n--- Tìm kiếm tài sản ---");
        System.out.println("1. Tìm theo mã tài sản (assetCode)");
        System.out.println("2. Tìm theo giá mua (lớn hơn mức nhập)");
        System.out.print("Chọn cách tìm: ");
        int type = Integer.parseInt(sc.nextLine().trim());

        switch (type) {
            case 1:
                System.out.print("Nhập mã tài sản cần tìm: ");
                String code = sc.nextLine().trim();
                search(code);           // Overloading: tìm theo String
                break;
            case 2:
                System.out.print("Nhập mức giá tối thiểu: ");
                double minPrice = Double.parseDouble(sc.nextLine().trim());
                search(minPrice);       // Overloading: tìm theo double
                break;
            default:
                System.out.println("⚠️  Lựa chọn không hợp lệ!");
        }
    }

    // Overloading 1: Tìm theo mã tài sản (String)
    static void search(String assetCode) {
        boolean found = false;
        for (Asset a : assetList) {
            if (a.getAssetCode().equalsIgnoreCase(assetCode)) {
                System.out.println("\n🔎 Kết quả tìm kiếm theo mã:");
                System.out.println(a);
                found = true;
                break;
            }
        }
        if (!found) {
            System.out.println("❌ Không tìm thấy tài sản với mã: " + assetCode);
        }
    }

    // Overloading 2: Tìm theo giá mua (double) - tìm những tài sản có giá >= minPrice
    static void search(double minPrice) {
        System.out.printf("\n🔎 Tài sản có giá mua >= %,.0f:\n", minPrice);
        boolean found = false;
        for (Asset a : assetList) {
            if (a.getPurchasePrice() >= minPrice) {
                System.out.println(a);
                found = true;
            }
        }
        if (!found) {
            System.out.printf("❌ Không có tài sản nào có giá >= %,.0f\n", minPrice);
        }
    }

    // ==================== 4. SỬA GIÁ MUA ====================
    static void updatePrice() {
        System.out.print("\nNhập mã tài sản cần sửa giá: ");
        String code = sc.nextLine().trim();

        Asset found = null;
        for (Asset a : assetList) {
            if (a.getAssetCode().equalsIgnoreCase(code)) {
                found = a;
                break;
            }
        }

        if (found == null) {
            System.out.println("❌ Không tìm thấy tài sản với mã: " + code);
            return;
        }

        System.out.println("Thông tin hiện tại: " + found);
        System.out.printf("Giá mua hiện tại: %,.0f\n", found.getPurchasePrice());

        System.out.print("Nhập giá mua mới: ");
        double newPrice = Double.parseDouble(sc.nextLine().trim());
        found.setPurchasePrice(newPrice);

        System.out.println("✅ Cập nhật giá mua thành công!");
        System.out.printf("Giá trị thị trường mới sau khấu hao: %,.0f\n", found.getMarketValue());
    }
}
