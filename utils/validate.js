const nameRegex = /^.+$/;  // Chấp nhận mọi ký tự
const typeRegex = /^.+$/;  // Chấp nhận mọi ký tự
const facultyRegex = /^.+$/;  // Chấp nhận mọi ký tự (bao gồm tiếng Việt)

const checkEmpty = payload => {
  const { name, type, semester, faculty } = payload;
  return !name || !type || !semester || !faculty;
};

module.exports = {
  validatePayload: payload => {
    const { name, type, faculty } = payload;
    const errors = [];

    if (checkEmpty(payload)) {
      errors.push("Tất cả các trường đều bắt buộc");
    }
    
    // Bỏ các validation regex khác, chỉ giữ check empty
    return errors.length > 0 ? errors : null;
  }
};