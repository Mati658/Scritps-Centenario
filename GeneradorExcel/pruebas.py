import re


test = '"<p><span style=\"font-weight:600;color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\">Largo Extendido:<\/span><span style=\"color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\"> 445 mm <\/span><span style=\"font-weight:600;color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\">Largo Cerrado:<\/span><span style=\"color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\"> 310 mm <\/span><span style=\"font-weight:600;color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\">Anclaje Superior:<\/span><span style=\"color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\"> GM 19 X 45 <\/span><span style=\"font-weight:600;color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\">Anclaje Inferior:<\/span><span style=\"color:#1b1b1b;font-family:Montserrat, sans-serif;font-size:12px;background-color:#efefef;\"> GM 19 X 45<\/span><\/p>"'

texto_limpio = re.sub(r'<[^>]+>', '', test)
texto_limpio = ' '.join(texto_limpio.split())
print(texto_limpio)