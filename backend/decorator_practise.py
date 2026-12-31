def decorator_practise(func):
    def exec(*args,**kwargs):
        print("Before Executing the function")
        ans = func(*args,**kwargs)
        print("After Executing the function")
        return ans
    return exec


@decorator_practise
def calculate_total(a,b,tax=0):
    return (a+b)*(1+tax/100)

if __name__ == '__main__' :
    number = calculate_total(100,200,tax=50)
    print(number)