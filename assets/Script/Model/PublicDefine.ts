import { log, sys } from "cc";
import { CONTRY_TAG } from "../Game/Common/CommonConst";

/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
export class PublicDefine {
	public static DEBUG_TAG = 0;
	public static DEBUG_NET_CONNECT_FLAG = 0;//0到服务器去取,1内网写死,2外网,4内网native和web
	public static Version = "1.0.0.0";
	public static downloadUrl = "";
	public static LastNewVersion = "1.0.0.0";

	//跳过热更新
	public static isSkipHotUp = false;
	//支付模拟通道开关[!!!!切记!!!!!!!!正式发布需要改false]	
	public static paysimulation = false
	///////////////////////////////////////////////////////以下不改动/////////////////////////////////////////////

	// 游戏注册赠送金币数
	public static firstreward = 50;
	public static isConnectSocket = false;

	// 模拟支付的配置
	public static paysimulationaction = "pay/submitInside";
	//http 头配置
	// 正式服地址
	public static MAIN_URL_HEAD_ZS_IN = "https://d1vfqxqez4208g.cloudfront.net/tp/"
	public static MAIN_URL_HEAD_ZS1_IN = "https://d1vfqxqez4208g.cloudfront.net"

	// 正式服地址 巴西
	public static MAIN_URL_HEAD_ZS = "https://di71g4edz9gu6.cloudfront.net/tp/"
	public static MAIN_URL_HEAD_ZS1 = "https://di71g4edz9gu6.cloudfront.net/"


	// 正式服地址 印尼
	public static MAIN_URL_HEAD_ZS_INDSIA = "https://api.indoask.com/tp/"
	public static MAIN_URL_HEAD_ZS1_INDSIA = "https://api.indoask.com/"
	public static MAIN_REMOTE_URL_LINK = "https://bra-game-cloud.s3.sa-east-1.amazonaws.com/creator382Indonesia/"
	public static MAIN_REMOTE_URL_LINK1 = "http://43.198.23.242:8001/creator382Indonesia/"

	// 测试服地址 巴西
	public static MAIN_URL_HEAD_CS = "http://18.167.94.6:8593/tp/"
	public static MAIN_URL_HEAD_CS1 = "http://18.167.94.6:8593/"

	// public static MAIN_URL_HEAD1 = "http://43.198.75.252:8593/";//需要修改
	// public static MAIN_URL_HEAD = "http://43.198.75.252:8593/tp/";//需要修改

	// 测试服地址 印度
	public static MAIN_URL_HEAD_CS_IN = "http://18.166.57.187:8593/tp/"
	public static MAIN_URL_HEAD_CS1_IN = "http://18.166.57.187:8593/"

	// public static MAIN_URL_HEAD1 = "http://18.166.57.187:8593/";//需要修改
	// public static MAIN_URL_HEAD = "http://18.166.57.187:8593/tp/";//需要修改

	// 测试服地址 印尼
	public static MAIN_URL_HEAD_CS_INDONESIA = "http://43.198.23.242:8593/tp/"
	public static MAIN_URL_HEAD_CS1_NDONESIA = "http://43.198.23.242:8593/"

	public static MAIN_URL_HEAD1 = "http://43.198.23.242:8593/";//需要修改
	public static MAIN_URL_HEAD = "http://43.198.23.242:8593/tp/";//需要修改

	//测试服

	public static MAIN_URL_IS_TEST = false;
	public static M_G_LAN_COUNTRY = CONTRY_TAG.INDIA;
	///public static M_IS_USE_LOCAL_GAME = true;

	public static LOCAL_SLOT_GAME = [119, 3017, 5006, 5007, 3014, 5002, 3020, 5004, 3018, 3016, 3015];
	// 正式WW
	// public static MAIN_URL_HEAD = "https://api.teenpatti666.lol/tp/"
	//游客登录接口
	public static gustLogin = "/lucyallmain/vsLogin";
	//账号登录相关
	public static countLogin = "/lucyallmain/smsLogin";
	//获取验证码
	public static getYzm = "/sm/send";
	//获取游戏列表
	public static getGameList = "/lucyallmain/hall"
	//获取游戏服务端口
	public static getGameServerInfo = "/set/gameServer";

	// 获取跑马灯信息
	public static getPMDScroll = "/lucyallmain/noticesList";
	// 获取房间列表信息
	public static roomListInfo = "/set/roomTypeList";
	// hot update address
	public static getHotupdateAddress = "http://43.198.75.252:8001/androidHotUpdate/data";//服务器端获取
	//登录信息
	public static logonSeverList = [];//ip
	public static logonPortList = [];//port

	public static curSeverIndex = 0;
	static wKingID_LuxuryFruit: any;
	public static setRoundRobinLogic() {
		var lenght = this.logonSeverList.length;
		if (this.logonSeverList.length > 0 && this.logonPortList.length > 0) {
			this._LogonAdress = this.logonSeverList[this.curSeverIndex];
			this._LogonPort = this.logonPortList[this.curSeverIndex];
			this.curSeverIndex++;
			this.curSeverIndex = this.curSeverIndex % lenght;
		}
	}

	public static _LogonAdress: string = "";
	static DeviceType_TOKEN: any;
	public static get LogonAdress() {
		return this._LogonAdress;
	}

	public static _LogonPort: number = 6007;
	public static get LogonPort() {
		return this._LogonPort;
	}

	public static posturl = "http://interface.inrummy.net/Notify/GoogleRechargeNotify.ashx";
	public static _isDebugType = 0;
	// 测试
	public static _bigFuncWeburl_test = "http://121.43.185.128:24953/interface.ashx";
	// 正式
	public static _bigFuncWeburl_zhengshi = "http://interface.inrummy.net/interface.ashx";
	// 开发
	public static _bigFuncWeburl_kaifa = "http://118.31.61.3:24953/interface.ashx";

	public static get bigFuncWeburl() {
		var url = PublicDefine._bigFuncWeburl_zhengshi
		if (PublicDefine._isDebugType == 1) {
			url = PublicDefine._bigFuncWeburl_test
		} else if (PublicDefine._isDebugType == 2) {
			url = PublicDefine._bigFuncWeburl_kaifa
		}
		if (sys.isBrowser) {
			var searchURL = window.location.search;
			if (searchURL.length > 0) {
				searchURL = searchURL.substring(1, searchURL.length);
				var targetPagekey = searchURL.split("&");
				var map = Object.create(null);
				for (let i = 0; i < targetPagekey.length; i++) {
					var key = targetPagekey[i].split("=")[0];
					var value = targetPagekey[i].split("=")[1];
					map[key] = value;
				}
				url = `${map["weburl"]}/interface.ashx`;
			}
		}

		log("[bigFuncWeburl] url", url)
		// url = "http://tpskyline.com:800/interface.ashx";
		return url;
	}

	//编译码
	public static CheckCode: string = "11E9E77D-C628-4FD6-AC60-91A541DBD5C1";
	// 

	//微信配置
	public static AppIDWX: string = "";
	public static AppSecretWX: string = "";
	public static AppIDWechatMiniGame = "";
	public static AppSecretWechatMiniGame = "";
	public static bigFuncNewWeburl = "";
	//无效值
	public static INVALID_WORD: number = 65535;

	public static US_NULL: number = 0x00;//没有状态
	public static US_FREE: number = 0x01;//站立状态
	public static US_SIT: number = 0x02;//坐下状态
	public static US_READY: number = 0x03;//同意状态
	public static US_LOOKON: number = 0x04;//旁观状态
	public static US_PLAYING: number = 0x05;//游戏状态
	public static US_OFFLINE: number = 0x06;//断线状态

	public static GAME_GENRE_GOLD: number = 0x0001;//断线状态
	public static GAME_GENRE_SCORE: number = 0x0002;//断线状态
	public static GAME_GENRE_MATCH: number = 0x0004;//断线状态
	public static GAME_GENRE_EDUCATE: number = 0x0008;//断线状态
	public static GAME_GENRE_PERSONAL: number = 0x0010;//断线状态

	public static LOGON_PLATFROM_NULL: number = 0x0000;//没有登录
	public static LOGON_PLATFROM_PHONE: number = 0x0001;//手机登录
	public static LOGON_PLATFROM_VISITOR: number = 0x0002;//游客登录
	public static LOGON_PLATFROM_PHONE_FAST: number = 0x0003;//手机快速登录
	public static LOGON_PLATFROM_WX: number = 0x0005;//wx
	public static LOGON_PLATFROM_FB: number = 0x0006;//wx
	public static LOGON_PLATFROM_GG: number = 0x0007;//google


	//系统消息
	public static SMT_CLOSE_ROOM: number = 0x0100;//没有登录
	public static SMT_CLOSE_GAME: number = 0x0200;//手机登录
	public static SMT_CLOSE_LINK: number = 0x0400;//游客登录
	public static SMT_CLOSE_INSURE: number = 0x0800;//游客登录

	//登录发送cbDeviceType
	// public static DeviceType_VISITOR:number						= 0x0000;//游客登录
	// public static DeviceType_TOKEN:number						= 0x0001;//TOKEN登录
	// public static DeviceType_PHONE:number						= 0x0002;//手机登录
	// public static DeviceType_FB:number				    		= 0x0003;//FB登录
	// public static DeviceType_GG:number				    		= 0x0004;//谷歌登录
	// public static DeviceType_ACCOUNT:number				    	= 0x0100;//账号登录
	public static DeviceType_PC = 0;
	public static DeviceType_ANDROID = 1;
	public static DeviceType_TOUCH = 2;
	public static DeviceType_IPHONE = 3;
	public static DeviceType_IPAD = 4;
	public static DeviceType_WEB = 5;

	//登录发送szPlatmID
	public static PlatformID_VISITOR: number = 100;//游客登录
	public static PlatformID_PHONE: number = 102;//PHONE登录
	public static PlatformID_FB: number = 103;//FB登录
	public static PlatformID_GG: number = 104;//GG登录
	public static PlatformID_ACCOUNT: number = 110;//账号登录
	//public static PlatformID:number								= 100;//游客登录

	//bigfun不同app的appid 这里做个记录
	public static AppId_TeenPatti: number = 100000053;
	public static AppId_CallBreak: number = 100000057;
	public static AppId_Casino: number = 100000072;
	public static AppId_RealRummy: number = 100000111;
	//game对应的id
	public static wKingID_TeenPatti: number = 10200004;
	public static wKingID_TeenPatti_Blind: number = 10200005;
	public static wKingID_TPJoker: number = 10200006;
	public static wKingID_TPAK47: number = 10200007;
	public static wKingID_TPShortcard: number = 10200008;

	public static wKingID_CallBreak: number = 10100005;
	public static wKingID_Rummy: number = 10100006;
	public static wKingID_AndarBahar: number = 20100001;
	public static wKingID_TPWar: number = 20100002;
	public static wKingID_TexasCowboy: number = 20100003;
	public static WkingID_Slots: number = 20100004;

	//game对应的kindMaskType
	public static wkingMsk_Hall = 10000;
	public static wKindMask_TeenPatti = 10001;

	public static wKindMask_TeenPattiNew = 101;

	public static wKindMask_Rummy = 353;
	public static wKindMask_AndarBahar = 354;


	public static wKindMask_CallBreak = 10004;
	public static wKindMask_TPWar = 10005;
	public static wKindMask_TexasCowboy = 10006;

	public static Task_AllLevel: number = 10000;
	//scene Tag
	// public static SCENE_TAG_LOGIN:number = 1;
	// public static SCENE_TAG_HALL:number = 2;
	// public static SCENE_TAG_GAME:number = 3;
	public static SCENE_TAG_LOGIN: number = 1;
	public static SCENE_TAG_LOGINING: number = 2;//登录成功但还没到大厅
	public static SCENE_TAG_HALL: number = 3;
	public static SCENE_TAG_GAME: number = 4;

	public static TIME_BACKGROUND = 0;

	//new game kindId
	// tp 101  Rummy  353 Slots 119  AndarBahar 354
	public static mGameIdArr = [101, 353, 119, 354];


	static GameVersion = {
		"10000": 1000, //大厅
		"10001": 1000,//teenpatti
		"10002": 1000,//rummy
		"10003": 1000,//AndarBahar
		"10004": 1000,//cb
		"10005": 1000,//TPWAR
		"10006": 1000,//TexasCowboy
		"10007": 1000,//shuiguo
	}
	//版本信息
	public static BASE_C_VERSION: number = 0;	 //底包版本

	//waitShowIime
	public static SHOWWAIT_MAXTIME: number = 15;//正在连接界面显示时间

	public static gy_type_adjust = "adjust";
	public static gy_type_kochava = "kochava";

	public static configtype_doubleAdd = 1;
	public static configtype_vip7days = 2;

	public static gy_type_TD = "talkingdate";

}
