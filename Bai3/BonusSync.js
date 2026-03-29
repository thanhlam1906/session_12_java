/**
 * BonusSync.js
 * Đồng bộ dữ liệu nhân viên sang 3 sheet thưởng:
 * New Year Eve, 2/9, Labour Day
 *
 * 2 flow tách biệt:
 *   - updateBonusSheets() → CẬP NHẬT nhân viên đã có (gọi từ Đồng bộ)
 *   - addStaffToBonus()   → THÊM MỚI nhân viên (gọi từ Thêm Nhân Sự)
 */

// ============================================================
// 1. XÁC ĐỊNH LOẠI HỢP ĐỒNG
// ============================================================

/**
 * Xác định loại hợp đồng dựa trên ngày vào công ty và chức vụ.
 * - INTERN (theo position) → "Thực Tập"
 * - < 2 tháng tính từ ngày lễ → "Thử Việc"
 * - < 1 năm → "Chính thức dưới 1 năm"
 * - ≥ 1 năm → "Chính thức trên 1 năm"
 *
 * @param {Date} startDate - Ngày vào công ty
 * @param {Date} holidayDate - Ngày lễ (mốc để tính)
 * @param {string} position - Chức vụ của nhân viên
 * @returns {string} Loại hợp đồng
 */
function determineContractType(startDate, holidayDate, position) {
    // Kiểm tra Intern theo cột Position
    if (position && position.toString().toUpperCase().trim() === "INTERN") {
        return "Thực Tập";
    }

    // Nếu không có ngày vào → mặc định "Chính thức trên 1 năm"
    if (!startDate || !(startDate instanceof Date) || isNaN(startDate.getTime())) {
        return "Chính thức trên 1 năm";
    }

    // Tính số ngày giữa ngày vào và ngày lễ
    const msPerDay = 1000 * 60 * 60 * 24;
    const diffDays = (holidayDate.getTime() - startDate.getTime()) / msPerDay;

    // < 2 tháng (~60 ngày) → Thử Việc
    if (diffDays < 60) {
        return "Thử Việc";
    }

    // < 1 năm (~365 ngày) → Chính thức dưới 1 năm
    if (diffDays < 365) {
        return "Chính thức dưới 1 năm";
    }

    // ≥ 1 năm → Chính thức trên 1 năm
    return "Chính thức trên 1 năm";
}


// ============================================================
// 2. TÌM VỊ TRÍ CHÈN THEO NHÓM CÔNG TY
// ============================================================

/**
 * Tìm dòng để chèn nhân viên mới → cuối nhóm công ty.
 *
 * @param {Sheet} sheet - Sheet cần tìm
 * @param {string} company - Tên công ty (VD: "VPA", "ADD", "ASG")
 * @param {number} companyCol - Số thứ tự cột Công ty (1-indexed)
 * @returns {number} Số dòng để chèn
 */
function findInsertRow(sheet, company, companyCol) {
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) return lastRow + 1;

    const companyData = sheet.getRange(2, companyCol, lastRow - 1, 1).getValues();
    let lastMatchRow = -1;

    for (let i = 0; i < companyData.length; i++) {
        if (companyData[i][0].toString().toUpperCase().trim() === company.toUpperCase().trim()) {
            lastMatchRow = i + 2; // +2 vì data bắt đầu từ dòng 2, index 0
        }
    }

    if (lastMatchRow === -1) {
        // Công ty chưa có trong sheet → thêm cuối bảng
        return lastRow + 1;
    }

    // Dòng ngay sau dòng cuối của nhóm công ty
    return lastMatchRow + 1;
}


// ============================================================
// 3. CẬP NHẬT THƯỞNG (chỉ update nhân viên ĐÃ CÓ)
//    Gọi từ flow "Đồng bộ Nhân sự đã chọn"
// ============================================================

/**
 * Cập nhật thông tin trên 3 sheet thưởng cho nhân viên đã tồn tại.
 * Nếu ID không tìm thấy → BỎ QUA (không thêm mới).
 *
 * @param {Array} peopleToUpdate - [{id, newName, company, startDate, position, ...}]
 * @returns {Array} Log kết quả
 */
function updateBonusSheets(peopleToUpdate) {
    if (!peopleToUpdate || peopleToUpdate.length === 0) return [];

    let logReport = [];
    const bonusSS = SpreadsheetApp.openById(CONFIG.FILES.BONUS_FILE);
    const currentYear = new Date().getFullYear();

    const bonusConfigs = [CONFIG.BONUS.NEW_YEAR, CONFIG.BONUS.NATIONAL_DAY, CONFIG.BONUS.LABOUR_DAY];

    bonusConfigs.forEach(bonusCfg => {
        try {
            const sheet = bonusSS.getSheetByName(bonusCfg.name);
            if (!sheet) {
                logReport.push(`❌ Thưởng [${bonusCfg.name}]: Không tìm thấy sheet.`);
                return;
            }

            const holidayDate = new Date(currentYear, bonusCfg.holidayMonth - 1, bonusCfg.holidayDay);
            const cols = bonusCfg.cols;
            let updatedCount = 0;
            let skippedCount = 0;

            peopleToUpdate.forEach(person => {
                if (!person.id || person.id === "") return;

                // Tìm ID trong sheet
                const lastRow = sheet.getLastRow();
                if (lastRow < 2) { skippedCount++; return; }

                const idFinder = sheet.getRange(2, cols.ID, lastRow - 1, 1)
                    .createTextFinder(person.id)
                    .matchEntireCell(true)
                    .findAll();

                if (idFinder.length === 0) {
                    // ID không có → bỏ qua (không thêm mới trong flow cập nhật)
                    skippedCount++;
                    return;
                }

                // Parse ngày vào công ty
                let startDate = person.startDate;
                if (startDate && !(startDate instanceof Date)) {
                    startDate = new Date(startDate);
                }

                // Tính hợp đồng & thưởng
                const contractType = determineContractType(startDate, holidayDate, person.position);
                const bonusAmount = bonusCfg.rates[contractType] || 0;

                // Cập nhật dòng đã tồn tại
                idFinder.forEach(cell => {
                    const row = cell.getRow();
                    sheet.getRange(row, cols.NAME).setValue(person.newName);
                    sheet.getRange(row, cols.COMPANY).setValue(person.company);
                    sheet.getRange(row, cols.CONTRACT).setValue(contractType);
                    sheet.getRange(row, cols.START_DATE).setValue(startDate || "");
                    sheet.getRange(row, cols.AMOUNT).setValue(bonusAmount);
                });
                updatedCount++;
            });

            logReport.push(`✅ Thưởng [${bonusCfg.name}]: Cập nhật ${updatedCount}, Bỏ qua ${skippedCount}.`);

        } catch (e) {
            logReport.push(`❌ Thưởng [${bonusCfg.name}]: Lỗi - ${e.message}`);
        }
    });

    return logReport;
}


// ============================================================
// 4. THÊM MỚI VÀO SHEET THƯỞNG (chỉ dành cho nhân viên MỚI)
//    Gọi từ flow "Thêm Nhân Sự Mới"
// ============================================================

/**
 * Thêm nhân viên mới vào 3 sheet thưởng.
 * Chèn dòng mới vào cuối nhóm công ty.
 * Nếu ID đã tồn tại → bỏ qua (không thêm trùng).
 *
 * @param {Object} person - {id, newName, company, startDate, position}
 * @returns {Array} Log kết quả
 */
function addStaffToBonus(person) {
    if (!person || !person.id) return [];

    let logReport = [];
    const bonusSS = SpreadsheetApp.openById(CONFIG.FILES.BONUS_FILE);
    const currentYear = new Date().getFullYear();

    const bonusConfigs = [CONFIG.BONUS.NEW_YEAR, CONFIG.BONUS.NATIONAL_DAY, CONFIG.BONUS.LABOUR_DAY];

    bonusConfigs.forEach(bonusCfg => {
        try {
            const sheet = bonusSS.getSheetByName(bonusCfg.name);
            if (!sheet) {
                logReport.push(`❌ Thưởng [${bonusCfg.name}]: Không tìm thấy sheet.`);
                return;
            }

            const holidayDate = new Date(currentYear, bonusCfg.holidayMonth - 1, bonusCfg.holidayDay);
            const cols = bonusCfg.cols;

            // Kiểm tra ID đã tồn tại chưa → tránh trùng
            const lastRow = sheet.getLastRow();
            if (lastRow >= 2) {
                const idFinder = sheet.getRange(2, cols.ID, lastRow - 1, 1)
                    .createTextFinder(person.id)
                    .matchEntireCell(true)
                    .findAll();

                if (idFinder.length > 0) {
                    logReport.push(`⚠️ Thưởng [${bonusCfg.name}]: ID ${person.id} đã tồn tại, bỏ qua.`);
                    return;
                }
            }

            // Parse ngày vào
            let startDate = person.startDate;
            if (startDate && !(startDate instanceof Date)) {
                startDate = new Date(startDate);
            }

            // Tính hợp đồng & thưởng
            const contractType = determineContractType(startDate, holidayDate, person.position);
            const bonusAmount = bonusCfg.rates[contractType] || 0;

            // Chèn dòng mới vào cuối nhóm công ty
            const insertRow = findInsertRow(sheet, person.company, cols.COMPANY);

            if (insertRow <= sheet.getLastRow()) {
                sheet.insertRowBefore(insertRow);
            }

            sheet.getRange(insertRow, cols.NAME).setValue(person.newName);
            sheet.getRange(insertRow, cols.COMPANY).setValue(person.company);
            sheet.getRange(insertRow, cols.CONTRACT).setValue(contractType);
            sheet.getRange(insertRow, cols.START_DATE).setValue(startDate || "");
            sheet.getRange(insertRow, cols.AMOUNT).setValue(bonusAmount);
            sheet.getRange(insertRow, cols.ID).setValue(person.id);

            logReport.push(`✅ Thưởng [${bonusCfg.name}]: Đã thêm ${person.newName}.`);

        } catch (e) {
            logReport.push(`❌ Thưởng [${bonusCfg.name}]: Lỗi - ${e.message}`);
        }
    });

    return logReport;
}
