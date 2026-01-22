class AttendancePolicy {
    static canPunchIn(attendance) {
        if (!attendance) return true;
        if (attendance.punchIn) return false;
        return true;
    }

    static canPunchOut(attendance) {
        if (!attendance || !attendance.punchIn) return false;
        if (attendance.punchOut) return false;
        return true;
    }
}

module.exports = AttendancePolicy;
