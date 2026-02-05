/**
      * 时间格式汇总
      * All Rights Reserved.
      * TimeFormatUtils.checkEmail()
  */

export class TimeFormatUtils {

	/*
	输入：时间戳
	返回：时间字符串20170619112825
	*/
	public static timeFormat1(time: Date): string {
		return String(time.getFullYear()) + TimeFormatUtils.addZero(time.getMonth() + 1) + TimeFormatUtils.addZero(time.getDate())
			+ TimeFormatUtils.addZero(time.getHours()) + TimeFormatUtils.addZero(time.getMinutes()) + TimeFormatUtils.addZero(time.getSeconds());
	}

	/*
	输入：时间戳
	返回：时间字符串17:10:10
	*/
	public static timeFormat2(time: Date): string {
		return TimeFormatUtils.addZero(time.getHours()) + ":" + TimeFormatUtils.addZero(time.getMinutes()) + ":" + TimeFormatUtils.addZero(time.getSeconds());
	}


	/*
       输入：时间戳
       返回：时间字符串2017-10-01
       */
	public static timeFormat3(time: Date): string {
		return String(time.getFullYear()) + "-" + TimeFormatUtils.addZero(time.getMonth() + 1) + "-" + TimeFormatUtils.addZero(time.getDate());
	}

	/*
	输入：时间戳
	返回：时间字符串17:10
	*/
	public static timeFormat4(time: Date): string {
		return TimeFormatUtils.addZero(time.getHours()) + ":" + TimeFormatUtils.addZero(time.getMinutes());
	}

	/*
	输入：时间戳
	返回：时间字符串2017-10-01 18:45:00
	*/
	public static timeFormatYMDSMS(time: Date): string {
		return String(time.getFullYear()) + "-" + TimeFormatUtils.addZero(time.getMonth() + 1) + "-" + TimeFormatUtils.addZero(time.getDate())
			+ "    " + TimeFormatUtils.addZero(time.getHours()) + ":" + TimeFormatUtils.addZero(time.getMinutes()) + ":" + TimeFormatUtils.addZero(time.getSeconds());
	}

	public static addZero(value: number): string {
		var str = String(value);
		if (value < 10) {
			str = "0" + str;
		}

		return str;
	}
}