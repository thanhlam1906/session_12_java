import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    static ArrayList<Drink> menu = new ArrayList<>();
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        int choice;
        do {
            printMenu();
            System.out.print("👉 Chọn chức năng: ");
            choice = Integer.parseInt(sc.nextLine().trim());

            switch (choice) {
                case 1: addDrink();        break;
                case 2: displayMenu();     break;
                case 3: applyPromotion();  break;
                case 4: deleteDrink();     break;
                case 5: showStatistics();  break;
                case 6:
                    System.out.println("\n✅ Cảm ơn bạn đã sử dụng CoffeeShop Pro. Hẹn gặp lại!");
                    break;
                default:
                    System.out.println("⚠️  Lựa chọn không hợp lệ. Vui lòng chọn lại.");
            }
        } while (choice != 6);
    }

    // ==================== MENU ====================
    static void printMenu() {
        System.out.println("\n╔══════════════════════════════════════════╗");
        System.out.println("║     ☕ QUẢN LÝ ĐỒ UỐNG                 ║");
        System.out.println("║        « CoffeeShop Pro »               ║");
        System.out.println("╠══════════════════════════════════════════╣");
        System.out.println("║  1. 📝 Thêm món vào Menu               ║");
        System.out.println("║  2. 📋 Hiển thị Menu                   ║");
        System.out.println("║  3. 🏷️  Áp dụng mã giảm giá            ║");
        System.out.println("║  4. 🗑️  Xóa món                        ║");
        System.out.println("║  5. 📊 Thống kê                        ║");
        System.out.println("║  6. 🚪 Thoát                           ║");
        System.out.println("╚══════════════════════════════════════════╝");
    }

    // ==================== 1. THÊM MÓN ====================
    static void addDrink() {
        System.out.println("\n--- Thêm món mới vào Menu ---");
        System.out.println("1. ☕ Cà phê");
        System.out.println("2. 🍹 Trà trái cây");
        System.out.print("Chọn loại: ");
        int type = Integer.parseInt(sc.nextLine().trim());

        System.out.print("Nhập mã món (ID): ");
        String id = sc.nextLine().trim();

        // Kiểm tra trùng ID
        for (Drink d : menu) {
            if (d.getId().equalsIgnoreCase(id)) {
                System.out.println("⚠️  Mã món đã tồn tại! Hủy thao tác.");
                return;
            }
        }

        System.out.print("Nhập tên món: ");
        String name = sc.nextLine().trim();

        System.out.print("Nhập giá (VND): ");
        double price = Double.parseDouble(sc.nextLine().trim());

        switch (type) {
            case 1:
                menu.add(new Coffee(id, name, price));
                System.out.println("✅ Đã thêm Cà phê \"" + name + "\" thành công!");
                break;
            case 2:
                menu.add(new FruitTea(id, name, price));
                System.out.println("✅ Đã thêm Trà trái cây \"" + name + "\" thành công!");
                break;
            default:
                System.out.println("⚠️  Loại không hợp lệ!");
        }
    }

    // ==================== 2. HIỂN THỊ MENU ====================
    static void displayMenu() {
        if (menu.isEmpty()) {
            System.out.println("\n📭 Menu đang trống. Hãy thêm món trước!");
            return;
        }

        System.out.println("\n=============================== MENU ĐỒ UỐNG ===============================");
        System.out.printf("| %-8s | %-25s | %14s | %-35s |\n",
                "Mã món", "Tên món", "Giá", "Cách pha chế");
        System.out.println("─".repeat(95));

        // Đa hình: gọi prepare() + toString() trên từng đối tượng
        for (Drink d : menu) {
            System.out.println(d);
        }

        System.out.println("═".repeat(95));
        System.out.printf("📊 Tổng số món: %d\n", menu.size());
    }

    // ==================== 3. ÁP DỤNG GIẢM GIÁ ====================
    static void applyPromotion() {
        if (menu.isEmpty()) {
            System.out.println("\n📭 Menu đang trống. Không có gì để giảm giá!");
            return;
        }

        System.out.print("\nNhập % giảm giá (VD: 10 cho 10%): ");
        double percentage = Double.parseDouble(sc.nextLine().trim());

        if (percentage <= 0 || percentage > 100) {
            System.out.println("⚠️  Phần trăm giảm giá không hợp lệ!");
            return;
        }

        System.out.printf("Áp dụng giảm %.0f%% cho tất cả đồ uống...\n", percentage);

        // Duyệt toàn bộ và gọi applyDiscount() từ Interface IPromotion
        for (Drink d : menu) {
            System.out.printf("  🏷️  %s: %,12.0f VND", d.getName(), d.getPrice());
            d.applyDiscount(percentage);
            System.out.printf(" → %,12.0f VND\n", d.getPrice());
        }

        System.out.println("✅ Đã áp dụng giảm giá thành công!");
    }

    // ==================== 4. XÓA MÓN ====================
    static void deleteDrink() {
        if (menu.isEmpty()) {
            System.out.println("\n📭 Menu đang trống.");
            return;
        }

        System.out.print("\nNhập mã món cần xóa: ");
        String id = sc.nextLine().trim();

        Drink found = null;
        for (Drink d : menu) {
            if (d.getId().equalsIgnoreCase(id)) {
                found = d;
                break;
            }
        }

        if (found == null) {
            System.out.println("❌ Không tìm thấy món với mã: " + id);
            return;
        }

        System.out.println("Sắp xóa: " + found);
        System.out.print("Bạn có chắc chắn? (y/n): ");
        String confirm = sc.nextLine().trim();

        if (confirm.equalsIgnoreCase("y")) {
            menu.remove(found);  // ArrayList: xóa không ảnh hưởng vị trí khác
            System.out.println("✅ Đã xóa món thành công!");
        } else {
            System.out.println("↩️  Đã hủy thao tác xóa.");
        }
    }

    // ==================== 5. THỐNG KÊ ====================
    static void showStatistics() {
        if (menu.isEmpty()) {
            System.out.println("\n📭 Menu đang trống. Chưa có gì để thống kê!");
            return;
        }

        double total = 0;
        double maxPrice = Double.MIN_VALUE;
        double minPrice = Double.MAX_VALUE;
        String maxName = "", minName = "";

        for (Drink d : menu) {
            total += d.getPrice();
            if (d.getPrice() > maxPrice) {
                maxPrice = d.getPrice();
                maxName = d.getName();
            }
            if (d.getPrice() < minPrice) {
                minPrice = d.getPrice();
                minName = d.getName();
            }
        }

        double avg = total / menu.size();

        System.out.println("\n╔══════════════════════ THỐNG KÊ ══════════════════════╗");
        System.out.printf("║  📊 Tổng số món trong menu:  %-24d ║\n", menu.size());
        System.out.printf("║  💰 Tổng giá trị menu:       %,20.0f VND ║\n", total);
        System.out.printf("║  📈 Giá trung bình:          %,20.0f VND ║\n", avg);
        System.out.printf("║  🔺 Món đắt nhất:  %-15s %,10.0f VND ║\n", maxName, maxPrice);
        System.out.printf("║  🔻 Món rẻ nhất:   %-15s %,10.0f VND ║\n", minName, minPrice);
        System.out.println("╚══════════════════════════════════════════════════════╝");
    }
}
