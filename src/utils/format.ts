/**
 * 格式化日期为 YYYY-MM-DD
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 估算中英文混排文章的阅读时长（分钟）
 */
export function estimateReadingTime(content: string): number {
  const plainText = content.replace(/```[\s\S]*?```/g, '').replace(/[#*`>\-\[\]()]/g, '');
  const chineseChars = (plainText.match(/[\u4e00-\u9fa5]/g) || []).length;
  const englishWords = (plainText.replace(/[\u4e00-\u9fa5]/g, ' ').match(/\b\w+\b/g) || []).length;
  const minutes = Math.ceil(chineseChars / 380 + englishWords / 200);
  return Math.max(1, minutes);
}
