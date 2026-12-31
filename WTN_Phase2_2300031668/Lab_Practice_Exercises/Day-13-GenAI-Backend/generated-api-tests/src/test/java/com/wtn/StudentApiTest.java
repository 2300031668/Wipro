package com.wtn;


import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import com.fasterxml.jackson.databind.ObjectMapper;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
@SpringBootTest(properties={"spring.datasource.url=jdbc:h2:mem:lab;DB_CLOSE_DELAY=-1","spring.datasource.driver-class-name=org.h2.Driver","spring.datasource.username=sa","spring.datasource.password=","spring.jpa.hibernate.ddl-auto=create-drop"})
@AutoConfigureMockMvc class StudentApiTest{
 @Autowired MockMvc mvc; @Autowired ObjectMapper mapper;
 @Test void crud()throws Exception{
 String json="{\"studentName\":\"Asha\",\"email\":\"a@x.com\",\"department\":\"CSE\",\"marks\":85}";
 String created=mvc.perform(post("/students").contentType("application/json").content(json)).andExpect(status().isCreated()).andReturn().getResponse().getContentAsString();
 long id=mapper.readTree(created).get("studentId").asLong();
 mvc.perform(get("/students")).andExpect(status().isOk());
 mvc.perform(get("/students/"+id)).andExpect(status().isOk()).andExpect(jsonPath("$.studentName").value("Asha"));
 mvc.perform(put("/students/"+id).contentType("application/json").content(json.replace("85","95"))).andExpect(jsonPath("$.marks").value(95));
 mvc.perform(post("/students").contentType("application/json").content(json)).andExpect(status().isConflict());
 mvc.perform(delete("/students/"+id)).andExpect(status().isNoContent());
 mvc.perform(get("/students/"+id)).andExpect(status().isNotFound());}
 @Test void invalid()throws Exception{mvc.perform(post("/students").contentType("application/json").content("{}")).andExpect(status().isBadRequest());}
}
