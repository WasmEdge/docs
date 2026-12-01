module.exports = function envPlugin() {
  const versions = {
    wasmedge_version: process.env.WASMEDGE_VERSION,
    wasmedge_go_version: process.env.WASMEDGE_GO_VERSION,
  };

  function replaceVersions(node) {
    for (const key of ['value', 'url', 'title', 'alt']) {
      if (typeof node[key] === 'string') {
        node[key] = node[key].replace(
          /\{\{\s*(wasmedge(?:_go)?_version)\s*\}\}/gi,
          (placeholder, name) => versions[name.toLowerCase()] || placeholder,
        );
      }
    }
    if (node.children) {
      node.children.forEach(replaceVersions);
    }
  }

  return replaceVersions;
};
