import { _decorator, Node } from 'cc';
import { CMD_Data } from "../Head/CMD_Data";
import { MyByteArray } from "../MyByteArray";
import { PublicDefine } from "./PublicDefine";

export class GameModel
{
	public _gameKind = null;
	public _gameView = null;
	public m_bOnGame = false;
	public m_cbGameStatus = -1;
	
	public _ClockFun = null;
	public _ClockID = PublicDefine.INVALID_WORD;
	public _ClockTime = 0;
	public _ClockChair = PublicDefine.INVALID_WORD;
	public _ClockViewChair = PublicDefine.INVALID_WORD;
	public constructor() 
	{
	}
//	//构建
	public create(view: Node, callback: any)
	{
//		//设置搜索路径
		this._gameKind = this.getGameKind()
		this._gameView = this.CreateView()
	}
	getGameKind()
	{
		return null;
	}
	CreateView()
	{
	}
	onExit()
	{
	}
//	//显示等待
	showPopWait()
	{
	}
//	//移除等待界面
	dismissPopWait()
	{
	}
	
//	//初始化游戏数据
	OnInitGameEngine()
	{
		this._ClockFun = null;
		this._ClockID = PublicDefine.INVALID_WORD;
		this._ClockTime = 0;
		this._ClockChair = PublicDefine.INVALID_WORD;
		this._ClockViewChair = PublicDefine.INVALID_WORD;
	}
//	//重置框架
	OnResetGameEngine()
	{
		this.KillGameClock();
		this.m_bOnGame = false;
	}
	KillGameClock()
	{
	}
	
	onExitRoom()
	{
//		//this.stopAllActions();
		this.dismissPopWait();
		this.KillGameClock();
//		//退出游戏回到大厅
	}
}


/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { CMD_Data } from "../Head/CMD_Data";
// import { MyByteArray } from "../MyByteArray";
// import { PublicDefine } from "./PublicDefine";
// 
// 
// export class GameModel 
// {
// 	public _gameKind = null;
// 	public _gameView = null;
// 	public m_bOnGame = false;
// 	public m_cbGameStatus = -1;
// 	
// 	public _ClockFun = null;
// 	public _ClockID = PublicDefine.INVALID_WORD;
// 	public _ClockTime = 0;
// 	public _ClockChair = PublicDefine.INVALID_WORD;
// 	public _ClockViewChair = PublicDefine.INVALID_WORD;
// 
// 
// 	public constructor() 
// 	{
// 	}
// 
// 	//构建
// 	public create(view: cc.Node, callback: any)
// 	{
// 		//设置搜索路径
// 		this._gameKind = this.getGameKind()
// 		this._gameView = this.CreateView()
// 	}
// 
// 	getGameKind()
// 	{
// 		return null;
// 	}
// 	CreateView()
// 	{
// 
// 	}
// 
// 	onExit()
// 	{
// 
// 	}
// 
// 	//显示等待
// 	showPopWait()
// 	{
// 
// 	}
// 	//移除等待界面
// 	dismissPopWait()
// 	{
// 
// 	}
// 
// 	
// 	//初始化游戏数据
// 	OnInitGameEngine()
// 	{
// 		this._ClockFun = null;
// 		this._ClockID = PublicDefine.INVALID_WORD;
// 		this._ClockTime = 0;
// 		this._ClockChair = PublicDefine.INVALID_WORD;
// 		this._ClockViewChair = PublicDefine.INVALID_WORD;
// 	}
// 
// 
// 	//重置框架
// 	OnResetGameEngine()
// 	{
// 		this.KillGameClock();
// 		this.m_bOnGame = false;
// 	}
// 
// 	KillGameClock()
// 	{
// 
// 	}
// 
// 	
// 	onExitRoom()
// 	{
// 		//this.stopAllActions();
// 		this.dismissPopWait();
// 		this.KillGameClock();
// 		//退出游戏回到大厅
// 	}
// 
// 
// }
