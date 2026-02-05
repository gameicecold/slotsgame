
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
//事件的数据结构

export class eventObject 
{
	public center_;
	public eventName_;
	public listener_;
	public tag_;
	public mainCmdID_;
	public subCmdID_;
	public pBuff_;

	constructor(args)
	{
		if(!args){return;};
		this.center_ = args.center ;//事件中心
		this.eventName_ = args.eventName;//事件名
		this.listener_ = args.listener;//监听器
		this.tag_ = args.tag;//tag标识
		this.mainCmdID_ = args.mainCmdID;
		this.subCmdID_ = args.subCmdID;
		this.pBuff_ = args.pBuff;
	};
	//移除监听
	remove(){
		this.center_.removeEventListener(this);
	};
	//获取事件名
	getEventName(){
		return this.eventName_;
	};
	//获取
	getListener(){
		return this.listener_;
	};
	getTag(){
		return this.tag_;
	};
}
