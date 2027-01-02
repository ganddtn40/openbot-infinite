import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "กำลังดำเนินการ…",
  "status.messaging.queued": "กำลังรอคำขอก่อนหน้าให้เสร็จ คำตอบจะมาที่นี่",
  "status.messaging.busy": "มีคำขอรออยู่มากเกินไป ลองอีกครั้งภายหลัง",
  "status.messaging.requestRefused": "ข้อความจาก {name} ไปไม่ถึงเอเจนต์ เพราะมีคำขอรออยู่มากเกินไป ส่งอีกครั้งเมื่อเอเจนต์ว่าง",
  "status.messaging.failed": "Openbot Infinite ไม่สามารถทำคำขอนี้ให้เสร็จได้ ดูรายละเอียดได้ที่โฮสต์ Openbot Infinite",
  "status.messaging.stalled": "เอเจนต์ไม่มีความคืบหน้าเป็นเวลานาน Openbot Infinite จึงยุติคำขอนี้ ส่งข้อความอีกครั้ง",
  "status.messaging.noAnswer": "Openbot Infinite ทำงานเสร็จโดยไม่มีคำตอบที่เป็นข้อความ",
  "status.messaging.answerNotPosted":
    "เอเจนต์ทำงานเสร็จแล้ว แต่ Openbot Infinite ยืนยันไม่ได้ว่าคำตอบถูกโพสต์ที่นี่ ถ้าไม่เห็นคำตอบ ให้ส่งข้อความอีกครั้ง",
  "status.messaging.answerNotConfirmed": "Openbot Infinite ยืนยันไม่ได้ว่าคำตอบนี้ถูกโพสต์แล้ว ผู้รับจึงอาจไม่ได้รับคำตอบ",
  "status.messaging.noAgent": "ยังไม่มีเอเจนต์ที่ตอบที่นี่ได้ เพิ่ม Slack Orchestrator ใน Openbot Infinite",
  "status.messaging.delegated": "เพื่อนร่วมทีมกำลังดำเนินการ คำตอบจะมาที่นี่",
  "status.messaging.delegatedBehindOtherWork": "เพื่อนร่วมทีมจะเริ่มทำหลังจากทำงานปัจจุบันเสร็จ คำตอบจะมาที่นี่",
  "status.messaging.delegatedTo": "เพื่อนร่วมทีม {agent} กำลังดำเนินการ คำตอบจะมาที่นี่",
  "status.messaging.delegatedToBusy": "เพื่อนร่วมทีม {agent} จะเริ่มทำหลังจากทำงานปัจจุบันเสร็จ คำตอบจะมาที่นี่",
  "status.messaging.stopped": "หยุดแล้ว",
  "status.messaging.stop": "หยุด",
  "status.messaging.approvalTitle": "Openbot Infinite ขออนุมัติเพื่อดำเนินการต่อ",
  "status.messaging.approvalTitleTeammate": "เพื่อนร่วมทีม {agent} ขออนุมัติเพื่อดำเนินการต่อ",
  "status.messaging.approvalCommand": "รันคำสั่ง",
  "status.messaging.approvalFileChange": "เปลี่ยนแปลงไฟล์",
  "status.messaging.approvalPermissions": "ขอสิทธิ์เพิ่มเติม",
  "status.messaging.approve": "อนุมัติ",
  "status.messaging.deny": "ปฏิเสธ",
  "status.messaging.approvedBy": "อนุมัติโดย {user}",
  "status.messaging.deniedBy": "ปฏิเสธโดย {user}",
  "status.messaging.answeredOnHost": "ตอบบนโฮสต์ Openbot Infinite แล้ว",
  "status.messaging.requestInactive": "คำขอนี้ไม่มีผลแล้ว",
  "status.messaging.onlyRequester": "มีเพียง {user} ที่ทำสิ่งนี้ได้ โฮสต์ Openbot Infinite ก็ตอบได้เช่นกัน",
  "status.messaging.hostOnly": "มีเพียงโฮสต์ Openbot Infinite ที่ตอบคำขอนี้ได้",
  "status.messaging.approvalTooLong":
    "คำขอนี้ยาวเกินไปที่จะแสดงที่นี่ อ่านทั้งหมดใน Openbot Infinite บนโฮสต์ Openbot Infinite เพื่ออนุญาต",
  "status.messaging.filesSkipped": "ไม่ได้ส่งบางไฟล์: {names}",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "ตอบใน Slack และส่งงานให้ทีม",
  "status.messaging.discordNoAgent": "ยังไม่มีเอเจนต์ที่ตอบที่นี่ได้ เพิ่ม Discord Orchestrator ใน Openbot Infinite",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "ตอบใน Discord และส่งงานให้ทีม",
  "status.messaging.integrationsSection": "การเชื่อมต่อ",
  "status.messaging.signInReceived": "Openbot Infinite ได้รับการติดตั้ง Slack แล้ว คุณปิดแท็บนี้ได้",
  "status.messaging.signInUnknown": "Openbot Infinite ไม่ได้เริ่มการติดตั้ง Slack นี้ เริ่มใหม่อีกครั้งใน Openbot Infinite",
  "status.messaging.telegramNoAgent":
    "ยังไม่มีเอเจนต์ที่ตอบที่นี่ได้ ใน Openbot Infinite ให้เปิด มาร์เก็ตเพลส > แอป > Telegram แล้วคลิก “เพิ่มเอเจนต์”",
  "status.messaging.telegramLinked":
    "Openbot Infinite เชื่อมต่อกับแชทนี้แล้ว กล่าวถึง {bot} หรือตอบกลับข้อความของ Openbot Infinite เพื่อถามเอเจนต์",
  "status.messaging.telegramNotLinked":
    "Openbot Infinite ยังไม่ได้เชื่อมต่อกับแชทนี้ หากต้องการเชื่อมต่อ ให้เปิดแอป Openbot Infinite ไปที่ มาร์เก็ตเพลส → แอป → Telegram บนคอมพิวเตอร์ ให้เลือก “เชื่อมต่อ Telegram” ก่อน หรือเลือก “ลิงก์แชท” หากมีแชทที่ลิงก์ไว้แล้ว จากนั้นเลือก “เพิ่มลงในกลุ่ม” หรือ “เปิดแชทส่วนตัว”",
  "status.messaging.telegramLinkTaken":
    "บัญชี Openbot Infinite อื่นเชื่อมต่อกับแชทนี้อยู่ หากต้องการเชื่อมต่อกับ Openbot Infinite ของคุณ ให้ยกเลิกการเชื่อมต่อในบัญชีอื่นก่อน: มาร์เก็ตเพลส → แอป → Telegram → ยกเลิกการเชื่อมต่อ",
  "status.messaging.telegramLinkLimit":
    "เซิร์ฟเวอร์ Openbot Infinite นี้มีแชท Telegram ครบจำนวนสูงสุดแล้ว หากต้องการเชื่อมต่อแชทนี้ ให้ยกเลิกการเชื่อมต่อแชทอื่นใน Openbot Infinite: มาร์เก็ตเพลส → แอป → Telegram",
  "status.messaging.telegramLinkExpired":
    "ลิงก์นี้หมดอายุหรือถูกใช้ไปแล้ว ใน Openbot Infinite ให้ไปที่ มาร์เก็ตเพลส → แอป → Telegram บนคอมพิวเตอร์ ให้เลือก “เชื่อมต่อ Telegram” ก่อน หรือเลือก “ลิงก์แชท” หากมีแชทที่ลิงก์ไว้แล้ว จากนั้นเลือก “เปิดแชทส่วนตัว” หรือ “เพิ่มลงในกลุ่ม” อีกครั้ง",
  "status.messaging.telegramLinkFailed":
    "Openbot Infinite ไม่สามารถเชื่อมต่อแชทนี้ได้ รอสักครู่ จากนั้นใน Openbot Infinite ให้ไปที่ มาร์เก็ตเพลส → แอป → Telegram บนคอมพิวเตอร์ ให้เลือก “เชื่อมต่อ Telegram” ก่อน หรือเลือก “ลิงก์แชท” หากมีแชทที่ลิงก์ไว้แล้ว แล้วเลือก “เพิ่มลงในกลุ่ม” หรือ “เปิดแชทส่วนตัว” อีกครั้ง",
  "status.messaging.telegramLinkRefusedGroup":
    "Openbot Infinite ไม่สามารถเชื่อมต่อกลุ่มนี้ได้ สาเหตุที่เป็นไปได้: ลิงก์หมดอายุ เซิร์ฟเวอร์ Openbot Infinite มีแชทครบจำนวนสูงสุดแล้ว หรือบัญชี Openbot Infinite อื่นเชื่อมต่อกับกลุ่มนี้อยู่ ใน Openbot Infinite ให้ไปที่ มาร์เก็ตเพลส → แอป → Telegram บนคอมพิวเตอร์ ให้เลือก “เชื่อมต่อ Telegram” ก่อน หรือเลือก “ลิงก์แชท” หากมีแชทที่ลิงก์ไว้แล้ว จากนั้นเลือก “เพิ่มลงในกลุ่ม” อีกครั้ง",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "ตอบใน Telegram และส่งงานให้ทีม",
  "status.messaging.whatsappGroupFailed": "ฉันดำเนินการตามคำขอของคุณไม่สำเร็จ",
  "status.messaging.whatsappNoAgent":
    "ยังไม่มีเอเจนต์ที่ตอบที่นี่ได้ ใน Openbot Infinite ให้เปิด มาร์เก็ตเพลส > แอป > WhatsApp แล้วเพิ่ม WhatsApp Orchestrator",
  "status.messaging.whatsappApprovalMenu": "ตอบ 1 เพื่ออนุมัติ หรือ 2 เพื่อปฏิเสธ",
  "status.messaging.whatsappDenyMenu": "ตอบ 2 เพื่อปฏิเสธ",
  "status.messaging.whatsappStopMenu": "ตอบ stop เพื่อหยุด",
  "status.messaging.whatsappQuotedMedia": "ไฟล์แนบ",
  "status.messaging.whatsappPairingCode": "หมายเลขนี้ตอบเฉพาะคนที่เจ้าของอนุญาตเท่านั้น แจ้งรหัสนี้ให้เจ้าของ: {code}",
  "status.messaging.whatsappPairingApproved": "ตอนนี้คุณส่งคำขอไปยังหมายเลขนี้ได้แล้ว",
  "status.messaging.whatsappOwnChat": "ส่งข้อความถึงตัวเอง",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Openbot Infinite เชื่อมต่อแล้ว*\n\nเขียนที่นี่เพื่อถามเอเจนต์ของคุณ WhatsApp Orchestrator จะตอบ หรือส่งงานให้เอเจนต์ที่เหมาะสม\n\nส่ง *stop* เพื่อหยุดคำขอ",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Openbot Infinite เชื่อมต่อแล้ว*\n\nคนที่คุณอนุญาตใน Openbot Infinite เขียนถึงหมายเลขนี้ได้แล้ว คนใหม่จะได้รับรหัส: อนุมัติรหัสใน Openbot Infinite ที่ “คำขอ”\n\nส่ง *stop* เพื่อหยุดคำขอ",
  "status.messaging.whatsappOtherOpenBot":
    "มี Openbot Infinite อื่นเชื่อมโยงกับหมายเลข WhatsApp นี้ คุณจึงอาจได้รับคำตอบสองครั้ง หากต้องการแก้ไข ให้เปิด “อุปกรณ์ที่เชื่อมโยง” ใน WhatsApp บนโทรศัพท์ แล้วออกจากระบบ Openbot Infinite ที่คุณไม่ได้ใช้",
  "status.messaging.whatsappPaused":
    "Openbot Infinite หยุดตอบที่นี่เป็นเวลา 10 นาที: มีข้อความเข้ามามากเกินไปในเวลาสั้นๆ หากมี Openbot Infinite อื่นเชื่อมโยงกับหมายเลขนี้ ให้เปิด “อุปกรณ์ที่เชื่อมโยง” ใน WhatsApp บนโทรศัพท์ แล้วออกจากระบบ Openbot Infinite ที่คุณไม่ได้ใช้",
  "status.messaging.whatsappNotDelivered": "WhatsApp ไม่ยอมรับคำตอบนี้ ผู้รับจึงไม่ได้รับคำตอบ",
  "status.messaging.whatsappPartlyDelivered": "WhatsApp ไม่ยอมรับคำตอบนี้ทั้งหมด ผู้รับจึงได้รับเพียงบางส่วน",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "ตอบใน WhatsApp และส่งงานให้ทีม",
} as const satisfies PartialTranslation<typeof source>;
