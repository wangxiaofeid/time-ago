import timeAgo from '../index';
import moment from 'moment';

describe('timeAgo function', () => {
  // 基础功能测试
  describe('Basic functionality', () => {
    it('should return null when startTime is not provided', () => {
      const result = timeAgo(null);
      expect(result).toBeNull();
    });

    it('should return null when startTime is undefined', () => {
      const result = timeAgo(undefined);
      expect(result).toBeNull();
    });

    it('should return null when startTime is invalid', () => {
      const result = timeAgo('invalid-date');
      expect(result).toBeNull();
    });

    it('should return null when endTime is invalid', () => {
      const startTime = '2025-01-01';
      const endTime = 'invalid-date';
      const result = timeAgo(startTime, endTime);
      expect(result).toBeNull();
    });
  });

  // 秒级差异测试
  describe('Second differences', () => {
    it('should calculate 30 seconds difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:00:30');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('30秒');
    });

    it('should calculate 1 second difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:00:01');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1秒');
    });
  });

  // 分钟级差异测试
  describe('Minute differences', () => {
    it('should calculate 1 minute difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:01:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1分钟');
    });

    it('should calculate 45 minutes difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:45:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('45分钟');
    });

    it('should include minutes and seconds', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:05:30');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('5分钟30秒');
    });
  });

  // 小时级差异测试
  describe('Hour differences', () => {
    it('should calculate 1 hour difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 11:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1小时');
    });

    it('should calculate 3 hours difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 13:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('3小时');
    });

    it('should include hours and minutes', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 12:30:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('2小时30分钟');
    });
  });

  // 天级差异测试
  describe('Day differences', () => {
    it('should calculate 1 day difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-23 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1天');
    });

    it('should calculate 7 days difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-29 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('7天');
    });

    it('should include days and hours', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-24 15:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('2天5小时');
    });
  });

  // 月级差异测试
  describe('Month differences', () => {
    it('should calculate 1 month difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-06-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1月');
    });

    it('should calculate 3 months difference', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-08-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('3月');
    });

    it('should include months and days', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-07-15 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1月24天');
    });

    it('should handle month boundary correctly', () => {
      const startTime = moment('2025-01-31 10:00:00');
      const endTime = moment('2025-02-28 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toMatch(/^0/);
    });
  });

  // 年级差异测试
  describe('Year differences', () => {
    it('should calculate 1 year difference', () => {
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1年');
    });

    it('should calculate 2 years difference', () => {
      const startTime = moment('2023-05-22 10:00:00');
      const endTime = moment('2025-05-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('2年');
    });

    it('should include years and months', () => {
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-08-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1年3月');
    });

    it('should include years, months and days', () => {
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-09-15 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1年3月24天');
    });
  });

  // 倒序时间测试（startTime > endTime）
  describe('Reverse time order', () => {
    it('should swap times when startTime is after endTime', () => {
      const startTime = moment('2025-05-22 15:00:00');
      const endTime = moment('2025-05-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('5小时');
    });

    it('should handle reversed dates correctly', () => {
      const startTime = moment('2025-06-22 10:00:00');
      const endTime = moment('2025-05-22 10:00:00');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1月');
    });
  });

  // 步长配置测试
  describe('Step configuration', () => {
    it('should return only first unit when step is 1', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 13:30:45');
      const result = timeAgo(startTime, endTime, { step: 1 });
      expect(result).toBe('3小时');
    });

    it('should return first two units when step is 2', () => {
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-25 13:30:45');
      const result = timeAgo(startTime, endTime, { step: 2 });
      expect(result).toBe('3天13小时');
    });

    it('should return all units when step is large', () => {
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-05-22 12:30:45');
      const result = timeAgo(startTime, endTime, { step: 10 });
      expect(result).toBe('1年12分钟45秒');
    });

    it('should use default step of 2 when not specified', () => {
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-09-15 15:30:45');
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1年3月');
    });
  });

  // 自定义 typeMap 测试
  describe('Custom typeMap configuration', () => {
    it('should use English strings when custom typeMap is provided', () => {
      const customConfig = {
        typeMap: {
          year: 'year',
          month: 'month',
          day: 'day',
          hour: 'hour',
          minute: 'min',
          second: 'sec',
        },
        step: 3,
      };
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-09-15 12:30:45');
      const result = timeAgo(startTime, endTime, customConfig);
      expect(result).toBe('1year3month24day');
    });

    it('should use custom symbols', () => {
      const customConfig = {
        typeMap: {
          year: 'Y',
          month: 'M',
          day: 'D',
          hour: 'H',
          minute: 'm',
          second: 's',
        },
        step: 2,
      };
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-22 12:30:45');
      const result = timeAgo(startTime, endTime, customConfig);
      expect(result).toBe('2H30m');
    });
  });

  // 获取数据对象测试
  describe('isData configuration', () => {
    it('should return data object when isData is true', () => {
      const config = {
        typeMap: {},
        step: 2,
        isData: true,
      };
      const startTime = moment('2025-05-22 10:00:00');
      const endTime = moment('2025-05-25 15:30:45');
      const result = timeAgo(startTime, endTime, config);
      expect(result).toEqual({
        yDiff: 0,
        mDiff: 0,
        dDiff: 3,
        hourDiff: 5,
        minDiff: 30,
        secDiff: 45,
      });
    });

    it('should return correct data for year difference', () => {
      const config = {
        typeMap: {},
        step: 2,
        isData: true,
      };
      const startTime = moment('2024-05-22 10:00:00');
      const endTime = moment('2025-08-15 14:30:45');
      const result = timeAgo(startTime, endTime, config);
      expect(result.yDiff).toBe(1);
      expect(result.mDiff).toBe(2);
      expect(result.dDiff).toBe(24);
      expect(result.hourDiff).toBe(4);
      expect(result.minDiff).toBe(30);
      expect(result.secDiff).toBe(45);
    });
  });

  // 边界情况测试
  describe('Edge cases', () => {
    it('should handle same time correctly', () => {
      const time = moment('2025-05-22 10:00:00');
      const result = timeAgo(time, time);
      expect(result).toBe('');
    });

    it('should handle string date format', () => {
      const startTime = '2025-05-22';
      const endTime = '2025-05-25';
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('3天');
    });

    it('should handle ISO format dates', () => {
      const startTime = '2025-05-22T10:00:00Z';
      const endTime = '2025-05-22T12:30:00Z';
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('2小时30分钟');
    });

    it('should handle timestamp format', () => {
      const startTime = moment('2025-05-22 10:00:00').valueOf();
      const endTime = moment('2025-05-22 11:00:00').valueOf();
      const result = timeAgo(startTime, endTime);
      expect(result).toBe('1小时');
    });
  });

  // 实际使用场景测试
  describe('Real world scenarios', () => {
    it('should calculate time ago from now when endTime is not provided', () => {
      const pastTime = moment().subtract(5, 'days').subtract(3, 'hours');
      const result = timeAgo(pastTime);
      expect(result).toContain('天');
    });

    it('should calculate time for post published 2 months and 10 days ago', () => {
      const publishTime = moment().subtract(2, 'months').subtract(10, 'days');
      const result = timeAgo(publishTime);
      expect(result).toMatch(/^2月10天|2月11天|2月9天/); // 允许轻微差异
    });

    it('should display "just now" equivalent when time difference is very small', () => {
      const startTime = moment().subtract(1, 'second');
      const result = timeAgo(startTime);
      expect(result).toBe('1秒');
    });
  });
});
