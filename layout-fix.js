try {
  const obj = JSON.parse($response.body);
  const list = obj && obj.data && obj.data.configList;
  let count = 0;

  if (Array.isArray(list)) {
    for (const item of list) {
      if (!/^advsDataBanner[12](?:-\d+)?$/.test(item.key)) continue;

      const value = JSON.parse(item.value);
      for (const key of ["banner1", "banner2"]) {
        if (value[key] && Array.isArray(value[key].data)) {
          value[key].data = [];
          count++;
        }
      }
      item.value = JSON.stringify(value);
    }
  }

  $done(count ? { body: JSON.stringify(obj) } : {});
} catch (error) {
  $done({});
}
