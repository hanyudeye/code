
liebiao = ["青菜", "白菜", "萝卜", "黄豆"]
liebiao.append("土豆")
liebiao.insert(0,"花菜")
# print(liebiao)

zidian={'头发':"黄色","身高":179,"性别":"男"}
# print(zidian["身高"])

# 定义函数阅读文件
def yueduwenjian():
    name="test.txt"
    with open(name,"r",encoding="utf-8") as f:
        content=f.readlines()[2]
        print(content)

yueduwenjian()


# open 函数怎么用，怎么阅读文件

# `open()` 用于打开文件，返回一个文件对象。常用模式：  
# - `"r"` 只读（默认）  
# - `"w"` 写入（覆盖）  
# - `"a"` 追加  
# - `"b"` 二进制模式  

# 读取文件内容的方法：  
# - `.read()` 读取全部文本  
# - `.readline()` 读取一行  
# - `.readlines()` 读取所有行，返回列表  

# 示例：  
# ```python
# with open("test.txt", "r", encoding="utf-8") as f:
#     content = f.read()
#     print(content)
# ```
# 使用 `with` 会自动关闭文件。
