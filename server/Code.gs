// วางใน Google Sheet ของผู้ปกครอง: ส่วนขยาย > Apps Script
function onOpen(){SpreadsheetApp.getUi().createMenu('Cover Dance').addItem('สร้างโค้ด 20 บาท','make20').addItem('สร้างโค้ด 50 บาท','make50').addItem('สร้างโค้ด 100 บาท','make100').addToUi();}
function make20(){make(20)} function make50(){make(50)} function make100(){make(100)}
function sheet(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();let s=ss.getSheetByName('codes');
  if(!s){s=ss.insertSheet('codes');s.appendRow(['code','thb','created','used_at','device']);}
  return s;
}
function make(thb){
  const code='SW'+Utilities.getUuid().replace(/-/g,'').slice(0,10).toUpperCase();
  sheet().appendRow([code,thb,new Date(),'','']);
  SpreadsheetApp.getUi().alert('โค้ด '+thb+' บาท: '+code);
}
function doGet(e){
  const code=String(e.parameter.code||'').trim().toUpperCase(),dev=String(e.parameter.dev||'').slice(0,40);
  const lock=LockService.getScriptLock();lock.waitLock(10000);
  try{
    const s=sheet(),rows=s.getDataRange().getValues();
    for(let i=1;i<rows.length;i++){
      if(String(rows[i][0])!==code)continue;
      // ใช้ได้ครั้งเดียว (เครื่องเดิมขอซ้ำได้ กรณีเน็ตหลุดก่อนได้รับของ)
      if(rows[i][3]&&String(rows[i][4])!==dev)return reply({ok:false,why:'used'});
      if(!rows[i][3])s.getRange(i+1,4,1,2).setValues([[new Date(),dev]]);
      SpreadsheetApp.flush();
      return reply({ok:true,thb:Number(rows[i][1]),id:code});
    }
    return reply({ok:false,why:'none'});
  }finally{lock.releaseLock();}
}
function reply(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
