package com.example.app.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class HelloController {

  @GetMapping("/hello")
  public Message hello(@RequestParam(defaultValue = "world") String name) {
    return new Message("Hello, " + name + "!");
  }

  static class Message {
    public String message;
    public Message(String message){ this.message = message; }
  }
}
