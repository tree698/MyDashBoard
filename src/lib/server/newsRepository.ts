import mysql, { type ResultSetHeader, type RowDataPacket } from 'mysql2/promise';
import moment from 'moment-timezone';

function requiredEnv(keys: string[], fallback?: string): string {
  for (const key of keys) {
    const value = process.env[key];
    if (value !== undefined && value !== '') return value;
  }

  if (fallback !== undefined) return fallback;
  throw new Error(`Missing environment variable: one of [${keys.join(', ')}]`);
}

const dbConfig = {
  host: requiredEnv(['DB_HOST', 'HOST']),
  user: requiredEnv(['DB_USER', 'USERNAME']),
  password: requiredEnv(['DB_PASSWORD', 'PASSWORD'], ''),
  database: requiredEnv(['DB_NAME', 'DATABASE']),
  port: Number(requiredEnv(['DB_PORT'], '3306')),
};

export type NewsRow = {
  id: string;
  name: string;
  title: string;
  date: string;
  language: string;
  summary: string | null;
  keyword: string | null;
  classification: string | null;
  background: string | null;
  memo: string | null;
};

type NewsDetailsRow = Pick<
  NewsRow,
  'summary' | 'keyword' | 'classification' | 'background' | 'memo'
>;

const NEWS_SELECT_COLUMNS = `
  id,
  name,
  title,
  date,
  language,
  title_trans AS summary,
  keyword,
  classification,
  background,
  memo
`;

const pool = mysql.createPool({
  host: dbConfig.host,
  user: dbConfig.user,
  password: dbConfig.password,
  database: dbConfig.database,
  port: dbConfig.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: 'Z',
});

function convertToSeoulTime<T extends { date: string }>(articles: T[]): T[] {
  return articles.map((article) => {
    const seoulTime = moment
      .utc(article.date)
      .tz('Asia/Seoul')
      .format('YYYY-MM-DD');

    return { ...article, date: seoulTime };
  });
}

function convertToUTC(startDate: string, endDate: string) {
  const seoulStartDate = moment
    .tz(startDate, 'Asia/Seoul')
    .startOf('day')
    .utc()
    .format('YYYY-MM-DD HH:mm:ss');

  const seoulEndDate = moment
    .tz(endDate, 'Asia/Seoul')
    .endOf('day')
    .utc()
    .format('YYYY-MM-DD HH:mm:ss');

  return { seoulStartDate, seoulEndDate };
}

export async function getTodayNews(): Promise<NewsRow[]> {
  const now = new Date();

  const startOfDay = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1, 15)
  );
  const endOfDay = new Date(
    Date.UTC(
      now.getUTCFullYear(),
      now.getUTCMonth(),
      now.getUTCDate(),
      14,
      59,
      59
    )
  );

  const [rows] = await pool.query<(RowDataPacket & NewsRow)[]>(
    `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE date BETWEEN ? AND ?`,
    [startOfDay.toISOString(), endOfDay.toISOString()]
  );

  return convertToSeoulTime(rows);
}

export async function getArticlesByNameAndDate(
  name: string,
  startDate: string,
  endDate: string
): Promise<NewsRow[]> {
  const { seoulStartDate, seoulEndDate } = convertToUTC(startDate, endDate);

  const query =
    name === 'all'
      ? `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE date >= ? AND date <= ? ORDER BY date DESC`
      : `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE name = ? AND date >= ? AND date <= ? ORDER BY date DESC`;

  const params =
    name === 'all'
      ? [seoulStartDate, seoulEndDate]
      : [name, seoulStartDate, seoulEndDate];

  const [rows] = await pool.query<(RowDataPacket & NewsRow)[]>(query, params);
  return convertToSeoulTime(rows);
}

export async function getArticlesByLanguageAndDate(
  language: string,
  startDate: string,
  endDate: string
): Promise<NewsRow[]> {
  const { seoulStartDate, seoulEndDate } = convertToUTC(startDate, endDate);

  const query =
    language === 'all'
      ? `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE date >= ? AND date <= ? ORDER BY date DESC`
      : `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE language = ? AND date >= ? AND date <= ? ORDER BY date DESC`;

  const params =
    language === 'all'
      ? [seoulStartDate, seoulEndDate]
      : [language, seoulStartDate, seoulEndDate];

  const [rows] = await pool.query<(RowDataPacket & NewsRow)[]>(query, params);
  return convertToSeoulTime(rows);
}

export async function searchByTitle(keyword: string): Promise<NewsRow[]> {
  const [rows] = await pool.query<(RowDataPacket & NewsRow)[]>(
    `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE title LIKE ? ORDER BY date DESC`,
    [`%${keyword}%`]
  );

  return convertToSeoulTime(rows);
}

export async function getArticleById(id: string): Promise<NewsRow | null> {
  const [rows] = await pool.query<(RowDataPacket & NewsRow)[]>(
    `SELECT ${NEWS_SELECT_COLUMNS} FROM news WHERE id = ?`,
    [id]
  );
  if (rows.length === 0) return null;
  return convertToSeoulTime(rows)[0] ?? null;
}

export async function updateSummary(
  id: string,
  summary: string
): Promise<ResultSetHeader> {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE news SET title_trans = ? WHERE id = ?',
    [summary, id]
  );
  return result;
}

export async function updateMemo(
  id: string,
  memo: string
): Promise<ResultSetHeader> {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE news SET memo = ? WHERE id = ?',
    [memo, id]
  );
  return result;
}

export async function updateClassification(
  id: string,
  classification: string
): Promise<ResultSetHeader> {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE news SET classification = ? WHERE id = ?',
    [classification, id]
  );
  return result;
}

export async function updateBackground(
  id: string,
  background: string
): Promise<ResultSetHeader> {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE news SET background = ? WHERE id = ?',
    [background, id]
  );
  return result;
}

export async function updateKeyword(
  id: string,
  keyword: string
): Promise<ResultSetHeader> {
  const [result] = await pool.query<ResultSetHeader>(
    'UPDATE news SET keyword = ? WHERE id = ?',
    [keyword, id]
  );
  return result;
}

export async function addArticle(article: Omit<NewsRow, 'id'>): Promise<number> {
  const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO news (name, title, date, language, title_trans, keyword, classification, background, memo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [
      article.name,
      article.title,
      article.date,
      article.language,
      article.summary,
      article.keyword,
      article.classification,
      article.background,
      article.memo,
    ]
  );
  return result.insertId;
}

export async function deleteArticlesByIds(ids: string[]): Promise<number> {
  const placeholders = ids.map(() => '?').join(', ');
  const query = `DELETE FROM news WHERE id IN (${placeholders})`;
  const [result] = await pool.query<ResultSetHeader>(query, ids);
  return result.affectedRows;
}

export async function getArticleDetailsById(
  id: string
): Promise<NewsDetailsRow | null> {
  const [rows] = await pool.query<(RowDataPacket & NewsDetailsRow)[]>(
    'SELECT title_trans AS summary, keyword, classification, background, memo FROM news WHERE id = ?',
    [id]
  );
  return rows[0] ?? null;
}

export async function executeRawQuery(query: string): Promise<RowDataPacket[]> {
  const [rows] = await pool.query<RowDataPacket[]>(query);
  return rows;
}
