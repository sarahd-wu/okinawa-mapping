import jinja2
env = jinja2.Environment()
template = env.from_string("Hello {{name}}!")
result = template.render(name="World")

print(result)