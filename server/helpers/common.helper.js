/**
 * Remove Null Data From Json Obj and set ''
 */
const removeNullDataInResponse = userData => {
  userData = JSON.stringify(userData, (key, value) =>
    value === null ? '' : value
  );
  return JSON.parse(userData);
};

/**
 * Return message as-is (translation removed)
 */
const translationTextMessage = keyword => {
  return keyword;
};

module.exports = {
  removeNullDataInResponse,
  translationTextMessage,
};
