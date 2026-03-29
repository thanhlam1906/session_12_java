const CONFIG = {
    COLS: {
        ID: 2,          // Cột B: Mã ID
        DEPT: 3,        // Cột C: Phòng ban (Division)
        NAME: 4,        // Cột D: Tên nhân viên
        COMPANY: 5,     // Cột E: Công ty
        POSITION: 6,    // Cột F: Chức vụ (Position)
        BIRTH: 11,
        GENDER: 8,
        START_DATE: 12   // Cột L: Ngày vào công ty (cần xác nhận số cột chính xác)
    },

    // 2. Từ điển viết tắt Chức vụ (Position Mapping)
    POS_MAP: {
        "PRESIDENT - CEO": "CEO",
        "CEO": "CEO",
        "VICE DIRECTOR": "VDIR",
        "DEPUTY MANAGER": "DPT",
        "MANAGER": "MNG",
        "SITE MANAGER": "SM",
        "TEAM LEADER": "LDR",
        "SUPERVISOR": "SUP",
        "TEAM ASSISTANT": "AST",
        "STAFF": "STF",
        "INTERN": "INT",
        "ARCHITECT": "ARC"
    },

    // 3. ID của các File 
    FILES: {
        PENALTY_BONUS: "1Up1DFaOAddIEX_ac-ewJb656P8cWrna8uHk3TuipjVE",
        BONUS_FILE: "",  // ← ĐIỀN ID FILE THƯỞNG VÀO ĐÂY
        ORG_CHART: "1lC2AGWH10r7ZWiFiUiO-uftIPzlMdfQ3L1PaGw34T7w",
        TIMESTAMP: "1ytMbWdEFGrAgyL0xKgp9OzTAOO62Sh7ma1WSOlFK2m4"
    },

    // 4. Cấu hình thưởng theo ngày lễ
    BONUS: {
        NEW_YEAR: {
            name: "New Year Eve",
            holidayMonth: 1, holidayDay: 1,
            cols: { NAME: 1, COMPANY: 2, CONTRACT: 3, START_DATE: 4, AMOUNT: 5, ID: 6 },
            rates: { "Chính thức trên 1 năm": 700000, "Chính thức dưới 1 năm": 500000, "Thử Việc": 300000, "Thực Tập": 300000 }
        },
        NATIONAL_DAY: {
            name: "2/9",
            holidayMonth: 9, holidayDay: 2,
            cols: { NAME: 1, COMPANY: 2, CONTRACT: 3, START_DATE: 4, AMOUNT: 5, ID: 6 },
            rates: { "Chính thức trên 1 năm": 500000, "Chính thức dưới 1 năm": 300000, "Thử Việc": 200000, "Thực Tập": 200000 }
        },
        LABOUR_DAY: {
            name: "Labour Day",
            holidayMonth: 5, holidayDay: 1,
            cols: { NAME: 1, COMPANY: 2, CONTRACT: 3, START_DATE: 4, AMOUNT: 5, ID: 6 },
            rates: { "Chính thức trên 1 năm": 500000, "Chính thức dưới 1 năm": 300000, "Thử Việc": 200000, "Thực Tập": 200000 }
        }
    }
};
